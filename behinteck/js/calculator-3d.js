import * as THREE from "./vendor/three.module.js";
import { calculateWeight, sections } from "./weight-math.mjs?v=lab2";
import { previewGeometry } from "./preview-geometry.mjs?v=lab2";
import { titanium, turned, slab } from "./titanium-studio.js?v=lab2";
import {
  amount,
  tr,
  shapeName,
  shapes,
  sectionArt,
  alloyOptions,
  readHandoff,
  widthLabel,
  dimensionLabels,
} from "./weight-kit.mjs?v=lab2";
import { orderList } from "./weight-order.mjs?v=lab2";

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
  const number = amount;
  const get = (id) => document.getElementById(id);
  const unit = get("lengthUnit"),
    play = get("modelPlay");
  get("lengthTitle").textContent = tr("طول L", "Length L");
  unit.setAttribute("aria-label", tr("واحد طول", "Length unit"));
  get("areaLabel").textContent = tr("سطح مقطع", "Section area");
  get("volumeLabel").textContent = tr("حجم کل", "Total volume");
  get("boreLabel").textContent = tr("اندازه داخلی", "Internal size");
  const order = orderList();
  const strip = document.querySelector(".weight-shape-strip");
  for (const key of Object.keys(shapes)) {
    const name = shapeName(key);
    shapeInput.add(new Option(name, key, key === "round", key === "round"));
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.shape = key;
    b.innerHTML =
      sectionArt({ shape: key, width: 30, diameter: 30, thickness: 6 }) +
      "<span>" +
      name +
      "</span>";
    strip.append(b);
  }
  alloyOptions(alloy);
  const incoming = readHandoff(location.search);
  if (incoming && calculateWeight(incoming).valid) {
    shapeInput.value = incoming.shape;
    alloy.value = incoming.alloy;
    for (const key of names)
      if (key in incoming) inputs[key].value = incoming[key];
  }
  unit.addEventListener("change", () => {
    if (inputs.length.value) {
      const adjusted =
        Number(inputs.length.value) * (unit.value === "m" ? 0.001 : 1000);
      inputs.length.value = Number(adjusted.toPrecision(14));
    }
    update();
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
    perspective,
    orthographic;
  let annotations = [],
    dimensionsVisible = true,
    lastValues,
    lastResult;
  let spinning = false,
    spinFrame,
    previous;
  function spin(time) {
    if (!spinning) return;
    if (previous && !document.hidden)
      yaw += Math.min(60, time - previous) * 0.00055;
    previous = time;
    draw();
    spinFrame = requestAnimationFrame(spin);
  }
  function autoplay(on) {
    spinning = on;
    cancelAnimationFrame(spinFrame);
    previous = 0;
    play.setAttribute("aria-pressed", String(on));
    play.textContent = on
      ? tr("توقف", "Pause")
      : tr("چرخش خودکار", "Auto rotate");
    if (on) {
      selectView(null);
      spinFrame = requestAnimationFrame(spin);
    }
  }
  play.onclick = () => autoplay(!spinning);
  autoplay(false);
  const stageButtons = () => stage.querySelectorAll("button");
  let activeView = "iso";
  const selectView = (name) => {
    if (activeView === "top" && !name && camera) {
      camera.position.set(0, 2.5, 10.6);
      camera.lookAt(0, -0.1, 0);
    }
    activeView = name;
    if (name === "end") camera = orthographic;
    else if (camera && camera === orthographic) {
      camera = perspective;
      camera.position.set(0, 0, 10.6);
      camera.lookAt(0, 0, 0);
    }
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
    autoplay(false);
    document.getElementById("modelFallback").hidden = false;
    if (lastResult?.valid)
      get("modelFallback").firstElementChild.innerHTML = sectionArt(lastValues);
    viewport.dataset.rendered = "fallback";
    stageButtons().forEach((b) => (b.disabled = true));
    annotationLayer.hidden = true;
  }
  const framePoint = new THREE.Vector3();
  function framingZoom() {
    if (camera !== perspective) return 1;
    let fit = Math.min(1.42, perspective.aspect * 0.83);
    const solid = geometryGroup.children[0];
    if (!solid) return fit;
    // Fit only the solid, keeping the controls' zoom relative to the fitted view.
    const bounds = solid.geometry.boundingBox;
    model.updateMatrixWorld(true);
    camera.updateMatrixWorld();
    camera.zoom = 1;
    camera.updateProjectionMatrix();
    for (let i=0; i<8; i++) {
      framePoint.set(
        (i & 1 ? bounds.min : bounds.max).x,
        (i & 2 ? bounds.min : bounds.max).y,
        (i & 4 ? bounds.min : bounds.max).z,
      ).applyMatrix4(solid.matrixWorld).project(camera);
      fit = Math.min(fit, 0.9 / Math.abs(framePoint.x), 0.87 / Math.abs(framePoint.y));
    }
    return fit;
  }
  function draw() {
    if (!renderer || !model || viewport.dataset.rendered === "fallback") return;
    if (camera === orthographic && lastResult?.valid) {
      const size = previewGeometry(lastValues);
      const vertical = ["round", "tube"].includes(lastValues.shape)
        ? size.diameter
        : lastValues.shape === "sheet"
          ? size.thickness
          : size.width;
      const horizontal = ["tube", "round"].includes(lastValues.shape)
        ? size.diameter
        : lastValues.shape === "hex"
          ? (size.width * 2) / Math.sqrt(3)
          : size.width;
      const aspect = perspective.aspect;
      const half = Math.max(vertical, horizontal / aspect) * 0.9;
      camera.top = half;
      camera.bottom = -half;
      camera.left = -half * aspect;
      camera.right = half * aspect;
    }
    model.rotation.set(pitch, yaw, roll);
    for (const a of annotations) {
      a.line.visible = activeView !== "end";
      if (a.endLine) a.endLine.visible = activeView === "end";
    }
    camera.zoom = zoom * framingZoom();
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    document.getElementById("modelZoomLevel").textContent =
      Math.round(zoom * 100) + "%";
    model.updateMatrixWorld(true);
    const occupied = [];
    for (const annotation of annotations) {
      const projected = model
        .localToWorld(
          (
            (activeView === "end" && annotation.endPoint) ||
            annotation.point
          ).clone(),
        )
        .project(camera);
      annotation.node.hidden =
        !dimensionsVisible ||
        projected.z > 1 ||
        projected.z < -1 ||
        (activeView === "end" && annotation.node.textContent.startsWith("L"));
      if (annotation.node.hidden) continue;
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
      let y = THREE.MathUtils.clamp(
        ((1 - projected.y) / 2) * viewport.clientHeight,
        18,
        viewport.clientHeight - 18,
      );
      const offset = y > viewport.clientHeight / 2 ? -32 : 32;
      for (let gap = 1; gap <= occupied.length; gap++) {
        if (
          !occupied.some(
            (p) => Math.abs(p.y - y) < 30 && Math.abs(p.x - x) < half + p.half,
          )
        )
          break;
        y += offset;
      }
      occupied.push({ x, y, half });
      annotation.node.style.left = x + "px";
      annotation.node.style.top = y + "px";
    }
  }
  function resetView() {
    autoplay(false);
    zoom = 1;
    yaw = -0.75;
    pitch = 0.18;
    roll = -0.12;
    selectView("iso");
    if (camera) {
      camera.position.set(0, 2.5, 10.6);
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
    // Schematic dimensions respond independently to edits. Arithmetic uses only
    // calculateWeight(), never these legibility-adjusted preview dimensions.
    const { length, diameter, width, thickness, innerRadius, boxWall } =
      previewGeometry(v);
    const halfLength = length / 2;
    const radial = ["round", "tube"].includes(v.shape);
    let geometry;
    material.uniforms.finish.value = radial ? 1 : 3;
    if (radial) {
      const r = diameter / 2,
        a = halfLength;
      const bevel = Math.min(0.025, a / 4, (r - innerRadius) / 4 || r / 4);
      const profile = [
        [r - bevel, -a],
        [r, -a + bevel],
        [r, a - bevel],
        [r - bevel, a],
      ];
      if (v.shape === "tube") profile.push([innerRadius, a], [innerRadius, -a]);
      else profile.push([0, a], [0, -a]);
      profile.push(profile[0]);
      geometry = turned(profile);
    } else if (v.shape === "hex") {
      const radius = width / Math.sqrt(3);
      geometry = new THREE.CylinderGeometry(radius, radius, length, 6);
      geometry.rotateZ(Math.PI / 2);
    } else if (v.shape === "box") {
      const a = width / 2,
        b = a - boxWall;
      const outline = new THREE.Shape();
      outline.moveTo(-a, -a);
      outline.lineTo(a, -a);
      outline.lineTo(a, a);
      outline.lineTo(-a, a);
      outline.closePath();
      const hole = new THREE.Path();
      hole.moveTo(-b, -b);
      hole.lineTo(-b, b);
      hole.lineTo(b, b);
      hole.lineTo(b, -b);
      hole.closePath();
      outline.holes.push(hole);
      geometry = new THREE.ExtrudeGeometry(outline, {
        depth: length,
        bevelEnabled: false,
      });
      geometry.translate(0, 0, -halfLength);
      geometry.rotateY(Math.PI / 2);
    } else {
      const h = (v.shape === "sheet" ? thickness : width) / 2;
      const bevel = Math.min(0.025, h / 4, width / 8, halfLength / 4);
      geometry = slab(halfLength - bevel, h - bevel, width / 2 - bevel, bevel);
    }
    geometry.computeBoundingBox();
    const solid = new THREE.Mesh(geometry, material);
    if (radial) solid.rotation.z = -Math.PI / 2;
    geometryGroup.add(solid);
    const edges = new THREE.EdgesGeometry(geometry, 25);
    const contour = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({
        color: 0x68819a,
        transparent: true,
        opacity: 0.26,
      }),
    );
    contour.rotation.copy(solid.rotation);
    geometryGroup.add(contour);
    dimensionGroup = new THREE.Group();
    dimensionGroup.visible = dimensionsVisible;
    geometryGroup.add(dimensionGroup);
    function ruler(start, end, tick) {
      const a = new THREE.Vector3(...start),
        b = new THREE.Vector3(...end);
      const points = [
        a,
        b,
        a.clone().sub(tick),
        a.clone().add(tick),
        b.clone().sub(tick),
        b.clone().add(tick),
      ];
      const line = new THREE.LineSegments(
        new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineBasicMaterial({
          color: 0x9bd4ff,
          transparent: true,
          opacity: 0.8,
        }),
      );
      dimensionGroup.add(line);
      return line;
    }
    // The projected length collapses in the end view. Put section dimensions
    // outside the silhouette in that view, including the across-flats ruler.
    function dimension(start, end, anchor, text, section) {
      const line = ruler(start, end, new THREE.Vector3(0, 0.11, 0.09));
      let endLine, endPoint;
      if (section) {
        const [from, to, label] = section.map(([x, y]) => [
          halfLength + 0.05,
          y,
          -x,
        ]);
        const tick =
          Math.max(
            radial ? diameter : width,
            v.shape === "sheet" ? thickness : 0,
          ) * 0.035;
        endLine = ruler(from, to, new THREE.Vector3(0, tick, tick));
        endPoint = new THREE.Vector3(...label);
      }
      const node = document.createElement("span");
      node.textContent = text;
      annotationLayer.appendChild(node);
      annotations.push({
        node,
        point: new THREE.Vector3(...anchor),
        line,
        endLine,
        endPoint,
      });
    }
    const y =
      -(radial ? diameter : v.shape === "sheet" ? thickness : width) / 2 - 0.48;
    dimension(
      [-halfLength, y, 0],
      [halfLength, y, 0],
      [0, y - 0.12, 0],
      "L · " + v.length + " m",
    );
    const side = radial ? diameter : width;
    const h = (v.shape === "sheet" ? thickness : side) / 2;
    const gap = Math.max(h * 2, side) * 0.13;
    const left = -(v.shape === "hex" ? side / Math.sqrt(3) : side / 2) - gap;
    const vertical = [
      [left, -h],
      [left, h],
      [left - gap, 0],
    ];
    const horizontal = [
      [-side / 2, -h - gap],
      [side / 2, -h - gap],
      [0, -h - gap * 2],
    ];
    const wall = radial ? h - innerRadius : boxWall;
    const gauge = [
      [0, h - wall],
      [0, h],
      [0, h + gap * 1.6],
    ];
    if (radial) {
      dimension(
        [halfLength + 0.5, -diameter / 2, 0],
        [halfLength + 0.5, diameter / 2, 0],
        [halfLength + 0.95, 0, 0],
        "D · " + v.diameter + " mm",
        vertical,
      );
      if (v.shape === "tube")
        dimension(
          [halfLength, innerRadius, 0],
          [halfLength, diameter / 2, 0],
          [halfLength, diameter / 2 + 0.7, 0],
          "t · " + v.thickness + " mm",
          gauge,
        );
    } else {
      if (v.shape === "hex") {
        dimension(
          [halfLength + 0.2, -width / 2, 0],
          [halfLength + 0.2, width / 2, 0],
          [halfLength + 0.6, 0, 0],
          "W · " + v.width + " mm",
          vertical,
        );
      } else {
        dimension(
          [halfLength + 0.25, 0, -width / 2],
          [halfLength + 0.25, 0, width / 2],
          [halfLength + 0.62, 0, 0],
          "W · " + v.width + " mm",
          horizontal,
        );
      }
      if (v.shape === "sheet" || v.shape === "box") {
        const yMax = (v.shape === "box" ? width : thickness) / 2;
        dimension(
          [halfLength, yMax - (v.shape === "box" ? boxWall : thickness), 0],
          [halfLength, yMax, 0],
          [halfLength, yMax + 0.43, 0],
          "t · " + v.thickness + " mm",
          v.shape === "box" ? gauge : vertical,
        );
      }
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
    perspective = new THREE.PerspectiveCamera(32, 1, 0.05, 100);
    orthographic = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.05, 100);
    camera = perspective;
    camera.position.set(0, 2.5, 10.6);
    camera.lookAt(0, -0.1, 0);
    model = new THREE.Group();
    scene.add(model);
    geometryGroup = new THREE.Group();
    model.add(geometryGroup);
    material = titanium(null, 1);
    material.uniforms.split.value = 12;
    resizeObserver = new ResizeObserver(() => {
      const width = viewport.clientWidth,
        height = viewport.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      perspective.aspect = width / height;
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
    autoplay(false);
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
    autoplay(false);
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
    autoplay(false);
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
      autoplay(false);
      selectView(name);
      yaw = name === "end" ? -Math.PI / 2 : 0;
      pitch = 0;
      roll = 0;
      zoom = 1;
      if (name === "top") camera.position.set(0, 10.6, 0.001);
      else camera.position.set(0, 0, 9.5);
      camera.lookAt(0, 0, 0);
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
      const backdrop = context.createRadialGradient(690, 460, 0, 800, 500, 900);
      backdrop.addColorStop(0, "#294e74");
      backdrop.addColorStop(1, "#061628");
      context.fillStyle = backdrop;
      context.fillRect(60, 146, 1480, 708);
      // Re-render at export resolution even when the phone preview is small.
      const ratio = renderer.getPixelRatio();
      const size = renderer.getSize(new THREE.Vector2());
      try {
        renderer.setDrawingBufferSize(viewport.clientWidth, viewport.clientHeight, imageScale);
        renderer.render(scene, camera);
        context.drawImage(renderer.domElement, imageX, imageY);
      } finally {
        renderer.setDrawingBufferSize(size.x, size.y, ratio);
        draw();
      }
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
      context.fillText(
        shapeName(lastValues.shape) +
          "   /   " +
          alloy.selectedOptions[0].textContent,
        70,
        120,
      );
      context.textAlign = "right";
      context.fillText(
        "A = " +
          lastResult.area.toPrecision(6) +
          " mm²     V = " +
          lastResult.volume.toPrecision(6) +
          " cm³",
        1530,
        120,
      );
      context.textAlign = "left";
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
        tr(
          "ابعاد مدل شماتیک است. وزن نظری بدون احتساب تلرانس و پرت محاسبه شده است.",
          "Schematic preview. Theoretical weight excludes tolerances and offcuts.",
        ),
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
    const active = ["density", "length", "quantity", ...sections[shape].fields];
    inputs.width.previousElementSibling.textContent =
      widthLabel(shape) + " W (mm)";
    names.forEach((name) => {
      const enabled = active.includes(name);
      const field = inputs[name].closest("[data-field]");
      if (field) field.hidden = !enabled;
      inputs[name].disabled = !enabled;
      inputs[name].removeAttribute("aria-invalid");
    });
    const values = {
      shape,
      alloy: alloy.value,
      ...Object.fromEntries(names.map((k) => [k, Number(inputs[k].value)])),
    };
    if (unit.value === "mm") values.length /= 1000;
    const result = calculateWeight(values);
    order(result.valid ? values : null);
    get("mobileMass").textContent = result.valid ? number(result.total) + " kg" : "—";
    get("modelArea").textContent = result.valid
      ? number(result.area) + " mm²"
      : "—";
    get("modelVolume").textContent = result.valid
      ? number(result.volume) + " cm³"
      : "—";
    get("modelBore").parentElement.hidden = !["box", "tube"].includes(shape);
    get("modelBore").textContent = result.valid
      ? number(
          (shape === "box" ? values.width : values.diameter) -
            2 * values.thickness,
        ) + " mm"
      : "—";
    get("modelFallback").firstElementChild.innerHTML = result.valid
      ? sectionArt(values)
      : "";
    lastValues = values;
    lastResult = result;
    document.getElementById("modelShapeName").textContent =
      shapeInput.selectedOptions[0].textContent;
    get("modelFormula").textContent =
      "A = " +
      sections[shape].formula +
      "   ·   kg = A(mm²) × L(m) × ρ(g/cm³) × Q / 1000";
    get("cornerNote").textContent =
      shape === "box"
        ? tr(
            "برای قوطی، گوشه‌ها بدون شعاع محاسبه شده‌اند.",
            "Square tube calculations assume sharp corners.",
          )
        : "";
    if (!result.valid) {
      outputs.forEach((el) => (el.textContent = "—"));
      autoplay(false);
      if (activeView === "end") resetView();
      get("modelError").textContent = result.invalid.includes("quantity")
        ? tr(
            "تعداد باید عدد صحیح مثبت باشد.",
            "Quantity must be a positive whole number.",
          )
        : result.invalid.includes("thickness") &&
            ["tube", "box"].includes(shape)
          ? tr(
              "ضخامت باید مثبت و کمتر از نصف اندازهٔ بیرونی باشد.",
              "Wall thickness must be positive and below half the outside size.",
            )
          : tr(
              "مقادیر مثبت و معتبر وارد کنید.",
              "Enter valid positive values.",
            );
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
    const dimensions = ["length", ...sections[shape].fields];
    get("modelDimensions").replaceChildren(
      ...dimensionLabels(values).map((text) => {
        const span = document.createElement("span");
        span.textContent = text;
        return span;
      }),
    );
    document.getElementById("modelSummary").textContent =
      shapeInput.selectedOptions[0].textContent +
      " · " +
      alloy.selectedOptions[0].textContent +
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
  form.addEventListener("input", (e) => {
    if (e.target.tagName === "INPUT") update();
  });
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
    autoplay(false);
    renderer?.dispose();
  });
  update();
}
document.addEventListener("DOMContentLoaded", init, { once: true });
