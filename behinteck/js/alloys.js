import { calculateWeight } from "./weight-math.mjs?v=lab2";
import { handoff, tr, amount } from "./weight-kit.mjs?v=lab2";

// Representative densities, in g/cm³, aligned with the calculator presets.
const samples = [
  {
    symbol: "Ti",
    title: "TITANIUM",
    grade: "Ti-6Al-4V",
    density: 4.43,
    tint: [0.77, 0.82, 0.89],
    text: [
      "تیتانیوم گرید ۵ استحکام بالایی نسبت به وزنش دارد. برای ساخت قطعات سبک و پُرتنش مثل پیچ و شفت کاربرد دارد.",
      "Grade 5 titanium offers high strength for its weight. It is often used for lightweight fasteners and shafts.",
    ],
  },
  {
    symbol: "Al",
    title: "ALUMINIUM",
    grade: "6061",
    density: 2.7,
    tint: [0.957, 0.976, 0.99],
    text: [
      "آلومینیوم ۶۰۶۱ سبک است و به‌خوبی ماشین‌کاری می‌شود. در ساخت پروفیل، قاب و قطعات تجهیزات به‌کار می‌رود.",
      "Lightweight and easy to machine, 6061 aluminium is used for extrusions, frames and equipment parts.",
    ],
  },
  {
    symbol: "Ni",
    title: "NICKEL",
    grade: "Nickel 200",
    density: 8.9,
    tint: [0.935, 0.847, 0.74],
    text: [
      "نیکل ۲۰۰ در برابر بسیاری از محلول‌های قلیایی مقاوم است. از آن در ساخت مخزن و لوله‌های فرایندی استفاده می‌شود.",
      "Nickel 200 resists many alkaline solutions, making it a useful choice for process tanks and piping.",
    ],
  },
  {
    symbol: "SS",
    title: "STAINLESS",
    grade: "AISI 316",
    density: 7.98,
    tint: [0.86, 0.89, 0.92],
    text: [
      "مولیبدن در ترکیب استیل ۳۱۶ مقاومت آن را در برابر خوردگی حفره‌ای افزایش می‌دهد. یکی از کاربردهایش ساخت تجهیزات غذایی است.",
      "Molybdenum in 316 stainless steel improves resistance to pitting. Typical uses include food processing equipment.",
    ],
  },
];
const clamp = (n, low = 0, high = 1) => Math.max(low, Math.min(high, n));

function init() {
  const root = document.getElementById("materials");
  const get = (selector) => root.querySelector(selector);
  const rtl = document.documentElement.dir === "rtl";
  const fallback = get(".fam-grid");
  const links = [...fallback.querySelectorAll("a")];
  const keys = get(".alloy-keys");
  const stage = get(".alloy-stage");
  const canvas = get("canvas");
  const proofs = get(".alloy-proofs");
  const gauge = get(".alloy-gauge");
  const input = get("#alloy-thickness");
  const detail = get(".alloy-detail");
  const calc = get(".alloy-calc");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let active = 0,
    hover = -1,
    studio,
    visible = false,
    frame = 0,
    lastTime = 0;
  let entered = false,
    intro = 0,
    flash = 0;
  const target = { yaw: 0, pitch: 0, scroll: 0, edge: 0 };
  const state = { ...target, thickness: Number(input.value), items: [] };

  get(".alloy-head a span").textContent = tr("همهٔ آلیاژها", "All alloys");
  get(".alloy-size label").textContent = tr(
    "ضخامت نمونه‌ها",
    "Sample thickness",
  );
  get(".alloy-measure p").textContent = tr(
    "وزن تقریبی هر ورق با ابعاد ۱۰۰ × ۵۰ میلی‌متر، به گرم",
    "Estimated weights in grams for 100 × 50 mm plates",
  );
  detail.querySelector("span").textContent = tr(
    "معرفی آلیاژ",
    "Explore family",
  );
  calc.querySelector("span").textContent = tr("ماشین‌حساب", "Calculator");
  const buttons = samples.map((sample, i) => {
    const name = links[i].querySelector("[data-i18n]").textContent;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.innerHTML = '<span></span><b dir="ltr"></b>';
    btn.firstElementChild.textContent = name;
    btn.onclick = () => choose(i);
    btn.onpointerenter = (event) => {
      if (event.pointerType === "mouse") {
        hover = i;
        request();
      }
    };
    btn.onpointerleave = () => {
      hover = -1;
      request();
    };
    keys.append(btn);
    const proof = document.createElement("div");
    proof.dir = "ltr";
    proof.innerHTML =
      "<small>0" +
      (i + 1) +
      "</small><strong>" +
      sample.symbol +
      "</strong><span>" +
      sample.title +
      "</span>";
    proofs.append(proof);
    state.items.push({ lift: i === 0 ? 1 : 0, hover: 0, arrival: 0, sweep: 5 });
    return btn;
  });
  function updateMass() {
    const thickness = Number(input.value);
    const plate = {
      shape: "sheet",
      length: 0.1,
      width: 50,
      thickness,
      quantity: 1,
    };
    get(".alloy-size output").textContent = amount(thickness) + " mm";
    gauge.firstElementChild.textContent = amount(thickness) + " mm";
    input.setAttribute(
      "aria-valuetext",
      amount(thickness) + tr(" میلی‌متر", " millimetres"),
    );
    input.style.setProperty(
      "--fill",
      (100 * (thickness - input.min)) / (input.max - input.min) + "%",
    );
    stage.style.setProperty("--depth", thickness);
    samples.forEach(({ density, grade }, i) => {
      const piece = { ...plate, density, alloy: String(density) };
      const grams = calculateWeight(piece).total * 1000;
      const button = buttons[i];
      button.lastElementChild.textContent = amount(grams, 2) + " g";
      button.setAttribute(
        "aria-label",
        [
          button.firstElementChild.textContent,
          grade,
          amount(grams, 2) + tr(" گرم", " grams"),
        ].join(" · "),
      );
      if (i === active) calc.href = "calculator.html?" + handoff(piece);
    });
    request();
  }
  function choose(i, animate = true) {
    active = i;
    const name = buttons[i].firstElementChild.textContent;
    const profile = get(".alloy-profile");
    get(".alloy-profile h3").textContent = name;
    get(".alloy-profile span").textContent = samples[i].grade;
    get(".alloy-profile p").textContent = tr(...samples[i].text);
    detail.href = links[i].getAttribute("href");
    detail.setAttribute("aria-label", detail.textContent + " · " + name);
    buttons.forEach((button, j) => {
      button.setAttribute("aria-pressed", String(i === j));
      proofs.children[j].classList.toggle("picked", i === j);
    });
    if (animate && !reduced.matches) {
      flash = performance.now();
      profile.getAnimations().forEach((a) => a.cancel());
      profile.animate(
        [
          { opacity: 0.18, transform: "translateY(8px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 370, easing: "cubic-bezier(.18,.75,.22,1)" },
      );
    }
    updateMass();
  }
  keys.addEventListener("keydown", (event) => {
    const dir = rtl ? -1 : 1;
    const delta = {
      ArrowLeft: -dir,
      ArrowRight: dir,
      ArrowUp: -1,
      ArrowDown: 1,
    }[event.key];
    if (!delta) return;
    event.preventDefault();
    choose(
      (buttons.indexOf(event.target) + delta + buttons.length) % buttons.length,
    );
    buttons[active].focus({ preventScroll: true });
  });
  // Show the actual edges while comparing plate thicknesses. Wait until the
  // pointer is released (or keyboard input stops) before returning face-up.
  let release,
    adjusting = false;
  function showEdge(on) {
    clearTimeout(release);
    target.edge = on ? 1 : 0;
    proofs.classList.toggle("edge-on", on);
    request();
  }
  function settle() {
    clearTimeout(release);
    release = setTimeout(() => showEdge(false), 670);
  }
  input.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    adjusting = true;
    input.setPointerCapture(e.pointerId);
    showEdge(true);
  });
  input.addEventListener("lostpointercapture", () => {
    adjusting = false;
    settle();
  });
  input.addEventListener("input", () => {
    showEdge(true);
    updateMass();
    if (!adjusting) settle();
  });
  choose(0, false);
  get(".alloy-lab").hidden = false;
  fallback.hidden = true;

  // Allow vertical page scrolling. A horizontal drag scrubs between samples.
  let drag;
  function point(e) {
    const box = stage.getBoundingClientRect();
    const x = clamp((e.clientX - box.left) / box.width);
    const y = clamp((e.clientY - box.top) / box.height);
    const column = clamp(
      Math.floor(((rtl ? 1 - x : x) - 0.096) / 0.202),
      0,
      samples.length - 1,
    );
    const index = studio ? studio.hit(x, y) : column;
    return { x, y, index, column };
  }
  stage.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    const p = point(e);
    drag = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      start: active,
      index: p.index,
    };
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", (e) => {
    if (!e.isPrimary) return;
    const p = point(e);
    if (drag && drag.id === e.pointerId) {
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y;
      if (!drag.horizontal && Math.abs(dx) > 9 && Math.abs(dx) > Math.abs(dy))
        drag.horizontal = true;
      if (drag.horizontal) {
        const i =
          drag.index < 0
            ? clamp(
                drag.start +
                  Math.round(((rtl ? -1 : 1) * dx) / (stage.clientWidth * 0.2)),
                0,
                3,
              )
            : p.column;
        if (i !== active) choose(i);
      }
    }
    target.yaw = (p.x - 0.5) * 1.25;
    target.pitch = (p.y - 0.5) * 1.18;
    hover = p.index;
    request();
  });
  stage.addEventListener("pointerup", (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    if (
      !drag.horizontal &&
      Math.abs(e.clientY - drag.y) < 10 &&
      drag.index >= 0
    )
      choose(drag.index);
    drag = null;
  });
  stage.addEventListener("lostpointercapture", () => {
    drag = null;
  });
  stage.addEventListener("pointerleave", () => {
    hover = -1;
    target.yaw = target.pitch = 0;
    request();
  });

  // Render on demand. The entrance, lift and light sweep all settle to rest.
  function request() {
    if (visible && studio && !frame && !document.hidden)
      frame = requestAnimationFrame(render);
  }
  function render(now) {
    frame = 0;
    if (!visible || !studio) return;
    const dt = lastTime ? Math.min(120, now - lastTime) : 17;
    lastTime = now;
    let moving = false;
    function follow(from, to, tau) {
      if (reduced.matches || Math.abs(to - from) < 0.001) return to;
      moving = true;
      return from + (to - from) * (1 - Math.exp(-dt / tau));
    }
    state.thickness = follow(state.thickness, Number(input.value), 75);
    for (const key of Object.keys(target))
      state[key] = follow(state[key], reduced.matches ? 0 : target[key], 130);
    state.items.forEach((pose, i) => {
      pose.lift = follow(pose.lift, i === active ? 1 : 0, 145);
      pose.hover = follow(
        pose.hover,
        !reduced.matches && i === hover ? 1 : 0,
        106,
      );
      const age = intro ? now - intro - i * 85 : 2000;
      const arrival = reduced.matches ? 1 : clamp(age / 1060);
      pose.arrival = (1 - arrival) ** 3;
      const gleam =
        flash && i === active ? (now - flash) / 880 : (age - 120) / 980;
      pose.sweep = reduced.matches ? 5 : -2 + clamp(gleam) * 4;
      if (!reduced.matches && (arrival < 1 || gleam < 1)) moving = true;
    });
    studio.draw(state);
    gauge.hidden = state.edge < 0.68;
    if (!gauge.hidden) {
      const { top, left, width } = studio.gauge(active);
      gauge.style.top = top + "%";
      gauge.style.left = left + "%";
      gauge.style.width = width + "%";
      gauge.style.opacity = clamp((state.edge - 0.68) / 0.25);
    }
    if (moving) request();
    else lastTime = 0;
  }
  function scroll() {
    if (!visible || reduced.matches || !studio) return;
    const box = stage.getBoundingClientRect();
    target.scroll = clamp(
      (box.top + box.height / 2 - innerHeight * 0.5) / innerHeight,
      -0.75,
      0.75,
    );
    request();
  }
  function activate() {
    if (!visible || !studio) return;
    if (!entered) {
      entered = true;
      intro = performance.now();
    }
    scroll();
    request();
  }
  async function load() {
    try {
      const ctx = canvas.getContext("webgl2", { alpha: true, antialias: true });
      if (!ctx) return;
      const { createAlloyStudio } = await import(
        "./alloy-studio.js?v=swatches1"
      );
      canvas.hidden = false;
      studio = createAlloyStudio(canvas, ctx, samples, rtl);
      for (const [i, pose] of state.items.entries()) {
        pose.lift = i === active ? 1 : 0;
        pose.arrival = reduced.matches ? 0 : 1;
      }
      state.thickness = Number(input.value);
      studio.draw(state);
      proofs.hidden = true;
      activate();
    } catch {
      studio = null;
      canvas.hidden = true;
      proofs.hidden = false;
    }
  }
  canvas.addEventListener("webglcontextlost", () => {
    studio = null;
    gauge.hidden = true;
    canvas.hidden = true;
    proofs.hidden = false;
  });
  new ResizeObserver(() => {
    studio?.resize();
    request();
  }).observe(stage);
  const near = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        near.disconnect();
        load();
      }
    },
    { rootMargin: "380px" },
  );
  near.observe(stage);
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.12;
      if (visible) activate();
    },
    { threshold: 0.12 },
  ).observe(stage);
  new IntersectionObserver(
    ([entry]) => {
      root.classList.toggle("alloy-in-view", entry.isIntersecting);
    },
    { rootMargin: "-80px 0px -58px" },
  ).observe(get(".alloy-lab"));
  document.addEventListener("visibilitychange", request);
  window.addEventListener("scroll", scroll, { passive: true });
  reduced.addEventListener("change", () => {
    intro = flash = 0;
    request();
  });
}
document.addEventListener("DOMContentLoaded", init, { once: true });
