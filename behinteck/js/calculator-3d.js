import * as THREE from "./vendor/three.module.js";
import { calculateWeight } from "./weight-math.mjs";

function init() {
  const I = window.BEHINTECK_I18N;
  if (!I) return;
  const t = I.t,
    fa = I.lang() === "fa";
  const form = document.getElementById("modelForm");
  const viewport = document.getElementById("modelViewport");
  const shapeInput = document.getElementById("modelShape");
  const alloy = document.getElementById("modelAlloy");
  const names = [
    "density",
    "diameter",
    "width",
    "thickness",
    "length",
    "quantity",
  ];
  const inputs = Object.fromEntries(
    names.map((name) => [name, form.elements.namedItem(name)]),
  );
  const outputs = ["PerMeter", "PerPiece", "Total"].map((s) =>
    document.getElementById("model" + s),
  );
  viewport.setAttribute("aria-label", t("calc3dViewer"));
  document
    .querySelector(".weight-shape-strip")
    .setAttribute("aria-label", t("calcProShapeGroup"));
  document
    .querySelector(".weight-view-presets")
    .setAttribute("aria-label", t("calcProViews"));
  const controls = document.querySelector(".weight-view-controls");
  controls.setAttribute("aria-label", t("calc3dViewer"));
  const number = (n) =>
    n < 0.0001
      ? n.toExponential(3)
      : n.toLocaleString(fa ? "fa-IR" : "en-GB", {
          maximumFractionDigits: 4,
          minimumFractionDigits: 0,
        });
  const stage = document.getElementById("modelStage");
  const annotationLayer = document.getElementById("modelAnnotations");
  const viewButtons = [...stage.querySelectorAll("[data-view]")];
  let renderer,
    scene,
    camera,
    model,
    geometryGroup,
    material,
    resizeObserver,
    dimensionGroup,
    environment;
  let annotations = [],
    dimensionsVisible = true,
    lastValues,
    lastResult;
  const stageButtons = () => stage.querySelectorAll("button");
  let activeView = "iso";
  const selectView = (name) => {
    activeView = name;
    viewButtons.forEach((button) =>
      button.setAttribute("aria-pressed", String(button.dataset.view === name)),
    );
  };

  let zoom = 1,
    yaw = -0.75,
    pitch = 0.18,
    roll = -0.12,
    current;
  function unavailable() {
    document.getElementById("modelFallback").hidden = false;
    viewport.dataset.rendered = "fallback";
    stageButtons().forEach((b) => (b.disabled = true));
    annotationLayer.hidden = true;
  }
  function draw() {
    if (!renderer || !model) return;
    model.rotation.set(pitch, yaw, roll);
    camera.zoom = zoom;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    document.getElementById("modelZoomLevel").textContent =
      Math.round(zoom * 100) + "%";
    model.updateMatrixWorld(true);
    for (const annotation of annotations) {
      const projected = model
        .localToWorld(annotation.point.clone())
        .project(camera);
      annotation.node.hidden =
        !dimensionsVisible ||
        projected.z > 1 ||
        projected.z < -1 ||
        (activeView === "end" && annotation.node.textContent.startsWith("L"));
      // Keep callouts inside the canvas at narrow widths and large zoom levels.
      const half = Math.min(
        annotation.node.offsetWidth / 2 + 6,
        viewport.clientWidth / 2,
      );
      const x = THREE.MathUtils.clamp(
        ((projected.x + 1) / 2) * viewport.clientWidth,
        half,
        viewport.clientWidth - half,
      );
      const y = THREE.MathUtils.clamp(
        ((1 - projected.y) / 2) * viewport.clientHeight,
        65,
        viewport.clientHeight - 18,
      );
      annotation.node.style.left = x + "px";
      annotation.node.style.top = y + "px";
    }
  }
  function resetView() {
    zoom = 1;
    yaw = -0.75;
    pitch = 0.18;
    roll = -0.12;
    selectView("iso");
    if (camera) {
      camera.position.set(0, 2.5, 9.5);
      camera.lookAt(0, -0.1, 0);
    }
    draw();
  }
  function clearModel() {
    if (!geometryGroup) return;
    geometryGroup.traverse((child) => {
      child.geometry?.dispose();
      if (child.material && child.material !== material)
        child.material.dispose();
    });
    geometryGroup.clear();
    annotationLayer.replaceChildren();
    annotations = [];
  }

  function updateModel(v) {
    if (!geometryGroup) return;
    clearModel();
    // Normalize overall length; exaggerate sub-pixel cross-sections for legibility.
    const length = 5.4,
      mmLength = v.length * 1000;
    const transverse = (mm) =>
      THREE.MathUtils.clamp((mm / mmLength) * length, 0.18, 2.8);
    const diameter = Math.max(1.05, transverse(v.diameter));
    let geometry;
    if (v.shape === "round") {
      geometry = new THREE.CylinderGeometry(
        diameter / 2,
        diameter / 2,
        length,
        64,
      );
      geometry.rotateZ(Math.PI / 2);
    } else if (v.shape === "sheet") {
      geometry = new THREE.BoxGeometry(
        length,
        transverse(v.thickness),
        Math.max(1.8, transverse(v.width)),
      );
    } else {
      const radius = diameter / 2;
      const inner = Math.min(
        radius - 0.035,
        radius * (1 - (v.thickness * 2) / v.diameter),
      );
      const cross = new THREE.Shape();
      cross.absarc(0, 0, radius, 0, Math.PI * 2, false);
      const hole = new THREE.Path();
      hole.absarc(0, 0, inner, 0, Math.PI * 2, true);
      cross.holes.push(hole);
      geometry = new THREE.ExtrudeGeometry(cross, {
        depth: length,
        bevelEnabled: false,
        curveSegments: 64,
        steps: 1,
      });
      geometry.translate(0, 0, -length / 2);
      geometry.rotateY(Math.PI / 2);
    }
    geometryGroup.add(new THREE.Mesh(geometry, material));
    const edges = new THREE.EdgesGeometry(geometry, 25);
    geometryGroup.add(
      new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({
          color: 0x526a87,
          transparent: true,
          opacity: 0.5,
        }),
      ),
    );
    dimensionGroup = new THREE.Group();
    dimensionGroup.visible = dimensionsVisible;
    geometryGroup.add(dimensionGroup);
    function dimension(start, end, anchor, text) {
      const a = new THREE.Vector3(...start),
        b = new THREE.Vector3(...end);
      const tick = new THREE.Vector3(0, 0.11, 0.09);
      const points = [
        a,
        b,
        a.clone().sub(tick),
        a.clone().add(tick),
        b.clone().sub(tick),
        b.clone().add(tick),
      ];
      dimensionGroup.add(
        new THREE.LineSegments(
          new THREE.BufferGeometry().setFromPoints(points),
          new THREE.LineBasicMaterial({
            color: 0x58779a,
            transparent: true,
            opacity: 0.8,
          }),
        ),
      );
      const node = document.createElement("span");
      node.textContent = text;
      annotationLayer.appendChild(node);
      annotations.push({ node, point: new THREE.Vector3(...anchor) });
    }
    const y =
      -(v.shape === "sheet" ? transverse(v.thickness) / 2 : diameter / 2) -
      0.55;
    dimension(
      [-2.7, y, 0],
      [2.7, y, 0],
      [0, y - 0.12, 0],
      "L · " + v.length + " m",
    );
    if (v.shape !== "sheet") {
      dimension(
        [3.2, -diameter / 2, 0],
        [3.2, diameter / 2, 0],
        [3.65, 0, 0],
        "D · " + v.diameter + " mm",
      );
      if (v.shape === "tube")
        dimension(
          [2.7, diameter / 2, 0],
          [2.7, diameter / 2 + 0.5, 0],
          [2.7, diameter / 2 + 0.7, 0],
          "t · " + v.thickness + " mm",
        );
    } else {
      const w = Math.max(1.8, transverse(v.width));
      dimension(
        [3.2, 0, -w / 2],
        [3.2, 0, w / 2],
        [3.65, 0.1, 0],
        "W · " + v.width + " mm",
      );
      dimension(
        [-2.7, transverse(v.thickness) / 2, 0],
        [-2.7, transverse(v.thickness) / 2 + 0.5, 0],
        [-2.7, transverse(v.thickness) / 2 + 0.7, 0],
        "t · " + v.thickness + " mm",
      );
    }
    viewport.dataset.shape = v.shape;
    draw();
  }
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    viewport.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");
    scene = new THREE.Scene();
    // Procedural photography softboxes: local reflection environment, no HDR download.
    const studio = new THREE.Scene();
    studio.background = new THREE.Color(0x8091a7);
    const panels = [
      [0, 5, 0, 12, 3, 5],
      [-5, 1, 2, 3, 9, 3],
      [4, 2, -3, 2, 8, 6],
    ];
    for (const [x, y, z, w, h, brightness] of panels) {
      const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color().setScalar(brightness),
          side: THREE.DoubleSide,
        }),
      );
      panel.position.set(x, y, z);
      panel.lookAt(0, 0, 0);
      studio.add(panel);
    }
    const pmrem = new THREE.PMREMGenerator(renderer);
    environment = pmrem.fromScene(studio, 0.04);
    scene.environment = environment.texture;
    studio.traverse((object) => {
      object.geometry?.dispose();
      object.material?.dispose();
    });
    pmrem.dispose();
    camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 2.5, 9.5);
    camera.lookAt(0, -0.1, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x516780, 3));
    const key = new THREE.DirectionalLight(0xffffff, 4);
    key.position.set(2, 5, 4);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xd4e5ff, 3);
    fill.position.set(-4, 1, -3);
    scene.add(fill);
    model = new THREE.Group();
    scene.add(model);
    geometryGroup = new THREE.Group();
    model.add(geometryGroup);
    material = new THREE.MeshStandardMaterial({
      color: 0x9faec0,
      metalness: 0.92,
      roughness: 0.22,
      envMapIntensity: 1.0,
      side: THREE.DoubleSide,
    });
    const grid = new THREE.GridHelper(12, 24, 0xc2cedc, 0xd7e0e9);
    grid.position.y = -2.15;
    grid.material.transparent = true;
    grid.material.opacity = 0.55;
    scene.add(grid);
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = shadowCanvas.height = 128;
    const shadowContext = shadowCanvas.getContext("2d");
    const gradient = shadowContext.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "rgba(23,52,84,.22)");
    gradient.addColorStop(1, "rgba(23,52,84,0)");
    shadowContext.fillStyle = gradient;
    shadowContext.fillRect(0, 0, 128, 128);
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(7.5, 3.4),
      new THREE.MeshBasicMaterial({
        map: new THREE.CanvasTexture(shadowCanvas),
        transparent: true,
        depthWrite: false,
      }),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -2.13;
    scene.add(shadow);
    resizeObserver = new ResizeObserver(() => {
      const width = viewport.clientWidth,
        height = viewport.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      draw();
    });
    resizeObserver.observe(viewport);
    renderer.domElement.addEventListener("webglcontextlost", (event) => {
      event.preventDefault();
      unavailable();
    });
    renderer.domElement.addEventListener("webglcontextrestored", () => {
      document.getElementById("modelFallback").hidden = true;
      stageButtons().forEach((b) => (b.disabled = false));
      annotationLayer.hidden = !dimensionsVisible;
      viewport.dataset.rendered = "webgl";
      draw();
    });
    viewport.dataset.rendered = "webgl";
  } catch (_) {
    renderer?.dispose();
    renderer = null;
    unavailable();
  }

  let dragging = null;
  viewport.addEventListener("pointerdown", (event) => {
    if (!renderer || event.button !== 0) return;
    selectView(null);
    dragging = { x: event.clientX, y: event.clientY };
    viewport.setPointerCapture(event.pointerId);
  });
  viewport.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    yaw += (event.clientX - dragging.x) * 0.01;
    pitch = THREE.MathUtils.clamp(
      pitch + (event.clientY - dragging.y) * 0.01,
      -1.4,
      1.4,
    );
    dragging = { x: event.clientX, y: event.clientY };
    draw();
  });
  for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
    viewport.addEventListener(event, () => (dragging = null));
  const changeZoom = (amount) => {
    zoom = THREE.MathUtils.clamp(zoom + amount, 0.65, 1.8);
    draw();
  };
  document.getElementById("modelRotate").addEventListener("click", () => {
    selectView(null);
    yaw += Math.PI / 6;
    draw();
  });
  document
    .getElementById("modelZoomIn")
    .addEventListener("click", () => changeZoom(0.15));
  document
    .getElementById("modelZoomOut")
    .addEventListener("click", () => changeZoom(-0.15));
  document
    .getElementById("modelResetView")
    .addEventListener("click", resetView);
  viewport.addEventListener("keydown", (event) => {
    if (!renderer) return;
    if (
      ![
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "+",
        "=",
        "-",
        "Home",
      ].includes(event.key)
    )
      return;
    event.preventDefault();
    if (event.key.startsWith("Arrow")) selectView(null);
    if (event.key === "ArrowLeft") yaw -= 0.15;
    if (event.key === "ArrowRight") yaw += 0.15;
    if (event.key === "ArrowUp") pitch = Math.max(-1.4, pitch - 0.15);
    if (event.key === "ArrowDown") pitch = Math.min(1.4, pitch + 0.15);
    if (event.key === "+" || event.key === "=") changeZoom(0.15);
    if (event.key === "-") changeZoom(-0.15);
    if (event.key === "Home") resetView();
    draw();
  });
  viewButtons.forEach((button) =>
    button.addEventListener("click", () => {
      const name = button.dataset.view;
      if (name === "iso") {
        resetView();
        return;
      }
      yaw = name === "end" ? Math.PI / 2 : 0;
      pitch = 0;
      roll = 0;
      zoom = name === "end" ? 1.3 : 1;
      if (name === "top") camera.position.set(0, 9.5, 0.001);
      else camera.position.set(0, 0, 9.5);
      camera.lookAt(0, 0, 0);
      selectView(name);
      draw();
    }),
  );
  document
    .getElementById("modelWireframe")
    .addEventListener("click", (event) => {
      material.wireframe = !material.wireframe;
      event.currentTarget.setAttribute(
        "aria-pressed",
        String(material.wireframe),
      );
      draw();
    });
  document
    .getElementById("modelDimensionsToggle")
    .addEventListener("click", (event) => {
      dimensionsVisible = !dimensionsVisible;
      if (dimensionGroup) dimensionGroup.visible = dimensionsVisible;
      annotationLayer.hidden = !dimensionsVisible;
      event.currentTarget.setAttribute(
        "aria-pressed",
        String(dimensionsVisible),
      );
      draw();
    });
  document
    .querySelectorAll(".weight-shape-strip [data-shape]")
    .forEach((button) =>
      button.addEventListener("click", () => {
        shapeInput.value = button.dataset.shape;
        update();
      }),
    );
  document.getElementById("modelSnapshot").addEventListener("click", () => {
    const status = document.getElementById("modelSnapshotStatus");
    if (!lastResult?.valid || !renderer) {
      status.textContent = t("calcProSnapshotInvalid");
      return;
    }
    try {
      draw(); // Read before WebGL discards its drawing buffer.
      const sheet = document.createElement("canvas");
      sheet.width = 1600;
      sheet.height = 1120;
      const context = sheet.getContext("2d");
      context.fillStyle = "#f4f6f9";
      context.fillRect(0, 0, sheet.width, sheet.height);
      const imageScale = Math.min(
        1440 / viewport.clientWidth,
        700 / viewport.clientHeight,
      );
      const imageX = (1600 - viewport.clientWidth * imageScale) / 2;
      const imageY = 150 + (700 - viewport.clientHeight * imageScale) / 2;
      context.drawImage(
        renderer.domElement,
        imageX,
        imageY,
        viewport.clientWidth * imageScale,
        viewport.clientHeight * imageScale,
      );
      // Reproduce projected callouts on the exported drawing, not just the canvas.
      if (dimensionsVisible)
        for (const { node } of annotations) {
          if (node.hidden) continue;
          const x = imageX + parseFloat(node.style.left) * imageScale;
          const y = imageY + parseFloat(node.style.top) * imageScale;
          context.font = "20px monospace";
          const width = context.measureText(node.textContent).width + 20;
          context.fillStyle = "#ffffff";
          context.fillRect(x - width / 2, y - 18, width, 36);
          context.fillStyle = "#173454";
          context.textAlign = "center";
          context.fillText(node.textContent, x, y + 7);
        }
      context.textAlign = "left";
      context.fillStyle = "#173454";
      context.font = "bold 32px sans-serif";
      context.fillText("BEHINTECH / PRECISION LAB", 70, 70);
      context.font = "22px sans-serif";
      context.fillText(shapeInput.selectedOptions[0].textContent, 70, 120);
      context.font = "24px monospace";
      context.fillText(
        "kg/m: " +
          lastResult.perMeter.toPrecision(6) +
          "    kg/pc: " +
          lastResult.perPiece.toPrecision(6),
        70,
        900,
      );
      context.fillText(
        "Q: " +
          lastValues.quantity +
          "    Total: " +
          lastResult.total.toPrecision(6) +
          " kg    Density: " +
          lastValues.density +
          " g/cm³",
        70,
        950,
      );
      context.font = "18px sans-serif";
      context.fillText(
        "Schematic preview; thin sections may be exaggerated. Theoretical mass, not a material certificate.",
        70,
        1020,
      );
      context.fillText(
        [...document.querySelectorAll("#modelDimensions span")]
          .map((span) => span.textContent)
          .join(" / "),
        70,
        1060,
      );
      const link = document.createElement("a");
      link.download = "BEHINTECH-" + lastValues.shape + "-calculation.png";
      link.href = sheet.toDataURL("image/png");
      link.click();
      status.textContent = t("calcProSnapshotDone");
    } catch (_) {
      status.textContent = t("calcProSnapshotError");
    }
  });
  function update() {
    const shape = shapeInput.value;
    document
      .querySelectorAll(".weight-shape-strip [data-shape]")
      .forEach((button) =>
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.shape === shape),
        ),
      );
    document.getElementById("modelSnapshotStatus").textContent = "";
    const active = [
      "density",
      "length",
      "quantity",
      ...(shape === "sheet"
        ? ["width", "thickness"]
        : shape === "tube"
          ? ["diameter", "thickness"]
          : ["diameter"]),
    ];
    names.forEach((name) => {
      const enabled = active.includes(name);
      inputs[name].closest("label").hidden = !enabled;
      inputs[name].disabled = !enabled;
      inputs[name].removeAttribute("aria-invalid");
    });
    const values = {
      shape,
      ...Object.fromEntries(
        names.map((name) => [name, Number(inputs[name].value)]),
      ),
    };
    const result = calculateWeight(values);
    lastValues = values;
    lastResult = result;
    document.getElementById("modelShapeName").textContent =
      shapeInput.selectedOptions[0].textContent;
    document.getElementById("modelFormula").textContent =
      shape === "round"
        ? "A = π × D² / 4"
        : shape === "tube"
          ? "A = π × t × (D − t)"
          : "A = W × t";
    if (!result.valid) {
      outputs.forEach((el) => (el.textContent = "—"));
      document.getElementById("modelError").textContent = t("calc3dError");
      result.invalid.forEach((name) =>
        inputs[name]?.setAttribute("aria-invalid", "true"),
      );
      clearModel();
      draw();
      document.getElementById("modelDimensions").replaceChildren();
      document.getElementById("modelSummary").textContent = t("calc3dError");
      return;
    }
    document.getElementById("modelError").textContent = "";
    [result.perMeter, result.perPiece, result.total].forEach(
      (v, i) => (outputs[i].textContent = number(v)),
    );
    const dimensions = [
      "length",
      ...(shape === "sheet"
        ? ["width", "thickness"]
        : shape === "tube"
          ? ["diameter", "thickness"]
          : ["diameter"]),
    ];
    document.getElementById("modelDimensions").replaceChildren(
      ...dimensions.map((name) => {
        const span = document.createElement("span");
        span.textContent =
          { length: "L", width: "W", diameter: "D", thickness: "t" }[name] +
          " = " +
          values[name] +
          (name === "length" ? " m" : " mm");
        return span;
      }),
    );
    document.getElementById("modelSummary").textContent =
      shapeInput.selectedOptions[0].textContent +
      " · " +
      [...document.querySelectorAll("#modelDimensions span")]
        .map((span) => span.textContent)
        .join(" / ") +
      " · " +
      t("toolQuantity") +
      ": " +
      values.quantity +
      " · ρ = " +
      values.density +
      " g/cm³";
    // Quantity/density changes affect mass, not geometry.
    const signature = JSON.stringify(
      dimensions.map((n) => values[n]).concat(shape),
    );
    if (current !== signature || !geometryGroup?.children.length)
      updateModel(values);
    current = signature;
  }
  inputs.density.addEventListener("input", () => (alloy.value = "custom"));
  alloy.addEventListener("change", () => {
    if (alloy.value !== "custom") inputs.density.value = alloy.value;
    update();
  });
  form.addEventListener("input", update);
  form.addEventListener("change", update);
  form.addEventListener("submit", (event) => event.preventDefault());
  form.addEventListener("reset", () =>
    setTimeout(() => {
      current = null;
      resetView();
      update();
    }, 0),
  );
  addEventListener("pagehide", (event) => {
    if (event.persisted) return;
    resizeObserver?.disconnect();
    clearModel();
    // Dispose the studio resources when navigating away, except for bfcache restores.
    scene?.traverse((object) => {
      if (object === geometryGroup) return;
      object.geometry?.dispose();
      object.material?.map?.dispose();
      if (object.material !== material) object.material?.dispose();
    });
    material?.dispose();
    environment?.dispose();
    renderer?.dispose();
  });
  update();
}
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", init);
else init();
