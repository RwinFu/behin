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
  const controls = document.querySelector(".weight-view-controls");
  controls.setAttribute("aria-label", t("calc3dViewer"));
  const number = (n) =>
    n < 0.0001
      ? n.toExponential(3)
      : n.toLocaleString(fa ? "fa-IR" : "en-GB", {
          maximumFractionDigits: 4,
          minimumFractionDigits: 0,
        });
  let renderer, scene, camera, model, geometryGroup, material, resizeObserver;
  let zoom = 1,
    yaw = -0.4,
    pitch = 0.25,
    current;
  function unavailable() {
    document.getElementById("modelFallback").hidden = false;
    viewport.dataset.rendered = "fallback";
    controls.querySelectorAll("button").forEach((b) => (b.disabled = true));
  }
  function draw() {
    if (!renderer || !model) return;
    model.rotation.set(pitch, yaw, -0.22);
    camera.zoom = zoom;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  function resetView() {
    zoom = 1;
    yaw = -0.4;
    pitch = 0.25;
    draw();
  }
  function clearModel() {
    if (!geometryGroup) return;
    while (geometryGroup.children.length) {
      const child = geometryGroup.children[0];
      child.geometry?.dispose();
      if (child.material && child.material !== material)
        child.material.dispose();
      geometryGroup.remove(child);
    }
  }
  function updateModel(v) {
    if (!geometryGroup) return;
    clearModel();
    // Normalize overall length; exaggerate sub-pixel cross-sections for legibility.
    const length = 5.4,
      mmLength = v.length * 1000;
    const transverse = (mm) =>
      THREE.MathUtils.clamp((mm / mmLength) * length, 0.18, 2.8);
    const diameter = Math.max(0.65, transverse(v.diameter));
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
        Math.max(0.8, transverse(v.width)),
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
    // A dimension rail follows the model; the numeric L value is in the key below.
    const points = [
      [-2.7, -1.65, 0],
      [2.7, -1.65, 0],
      [-2.7, -1.53, 0],
      [-2.7, -1.77, 0],
      [2.7, -1.53, 0],
      [2.7, -1.77, 0],
    ];
    geometryGroup.add(
      new THREE.LineSegments(
        new THREE.BufferGeometry().setFromPoints(
          points.map((p) => new THREE.Vector3(...p)),
        ),
        new THREE.LineBasicMaterial({ color: 0x173454 }),
      ),
    );
    viewport.dataset.shape = v.shape;
    draw();
  }
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    viewport.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 3, 10);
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
      color: 0xc2cedb,
      metalness: 0.55,
      roughness: 0.3,
      side: THREE.DoubleSide,
    });
    const grid = new THREE.GridHelper(12, 24, 0xc2cedc, 0xd7e0e9);
    grid.position.y = -2.15;
    scene.add(grid);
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
      controls.querySelectorAll("button").forEach((b) => (b.disabled = false));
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
    if (event.key === "ArrowLeft") yaw -= 0.15;
    if (event.key === "ArrowRight") yaw += 0.15;
    if (event.key === "ArrowUp") pitch = Math.max(-1.4, pitch - 0.15);
    if (event.key === "ArrowDown") pitch = Math.min(1.4, pitch + 0.15);
    if (event.key === "+" || event.key === "=") changeZoom(0.15);
    if (event.key === "-") changeZoom(-0.15);
    if (event.key === "Home") resetView();
    draw();
  });
  function update() {
    const shape = shapeInput.value;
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
  addEventListener("pagehide", () => {
    resizeObserver?.disconnect();
    clearModel();
    material?.dispose();
    renderer?.dispose();
  });
  update();
}
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", init);
else init();
