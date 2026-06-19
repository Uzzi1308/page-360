let THREE;

initPreviewProtection();
window.addEventListener("DOMContentLoaded", initProductTabs);
window.addEventListener("DOMContentLoaded", initMarqueeGallery);
window.addEventListener("load", initMarqueeGallery);
window.addEventListener("resize", debounce(initMarqueeGallery, 160));
window.addEventListener("DOMContentLoaded", initStoreFinder);
window.addEventListener("DOMContentLoaded", initWholesaleForm);
window.addEventListener("DOMContentLoaded", initMotionInteractions);

function initPreviewProtection() {
  const blockedKeys = new Set(["F12"]);

  document.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });

  document.addEventListener("dragstart", (event) => {
    if (event.target?.closest?.("img")) event.preventDefault();
  });

  document.addEventListener("selectstart", (event) => {
    if (!event.target?.closest?.("input, textarea, select")) event.preventDefault();
  });

  document.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    const isCtrlOrMeta = event.ctrlKey || event.metaKey;
    const blockedShortcut =
      blockedKeys.has(event.key) ||
      (isCtrlOrMeta && (key === "u" || key === "s")) ||
      (isCtrlOrMeta && event.shiftKey && (key === "i" || key === "j" || key === "c"));

    if (!blockedShortcut) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
}

function initHeroCan() {
if (!THREE) return;
const canvas = document.querySelector("#canCanvas");
const stage = document.querySelector(".can-stage");

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
camera.position.set(0, 0.15, 11.2);

const root = new THREE.Group();
root.rotation.z = -0.26;
root.rotation.y = -0.23;
scene.add(root);

const env = new THREE.HemisphereLight(0xffffff, 0x292929, 2.1);
scene.add(env);

const key = new THREE.DirectionalLight(0xffffff, 4.6);
key.position.set(-3.7, 5, 5.4);
key.castShadow = true;
scene.add(key);

const rim = new THREE.DirectionalLight(0xffffff, 2.2);
rim.position.set(4, 1.3, 3);
scene.add(rim);

const redLight = new THREE.PointLight(0xd80d0d, 2.5, 8);
redLight.position.set(-2.2, -1.2, 2.5);
scene.add(redLight);

function makeLabelTexture() {
  const c = document.createElement("canvas");
  c.width = 1200;
  c.height = 1800;
  const ctx = c.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, c.width, 0);
  g.addColorStop(0, "#050505");
  g.addColorStop(0.5, "#181818");
  g.addColorStop(1, "#050505");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = "rgba(255,255,255,.05)";
  for (let i = 0; i < 180; i++) {
    ctx.fillRect(Math.random() * c.width, Math.random() * c.height, Math.random() * 2 + 1, Math.random() * 90 + 12);
  }

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#f2f2f2";
  ctx.font = "900 70px Impact, Arial Black, sans-serif";
  ctx.fillText("3-SIXTY", c.width / 2, 255);

  ctx.fillStyle = "#f2f2f2";
  ctx.font = "900 250px Impact, Arial Black, sans-serif";
  ctx.fillText("360", c.width / 2, 450);

  ctx.save();
  ctx.translate(c.width / 2, 650);
  ctx.rotate(-0.08);
  ctx.fillStyle = "#f33a32";
  ctx.font = "900 italic 190px Arial Black, Impact, sans-serif";
  ctx.fillText("PAINT", 0, 0);
  ctx.restore();

  paintDrips(ctx, "#f33a32", 310, 640, 550, 22, 12);

  ctx.fillStyle = "#f33a32";
  ctx.fillRect(345, 790, 510, 90);
  ctx.fillStyle = "#131313";
  ctx.font = "900 italic 45px Inter, Arial, sans-serif";
  ctx.fillText("SPRAY PAINT", c.width / 2, 836);

  ctx.fillStyle = "#f4f4f4";
  ctx.font = "800 52px Inter, Arial, sans-serif";
  ctx.fillText("ACABADO MATE", c.width / 2, 960);
  ctx.fillText("ALTA COBERTURA", c.width / 2, 1022);

  makeSilverBand(ctx, c.width, c.height);

  ctx.fillStyle = "#e8e8e8";
  ctx.font = "900 33px Inter, Arial, sans-serif";
  ctx.fillText("DANGER!", c.width / 2, 1370);
  ctx.font = "700 24px Inter, Arial, sans-serif";
  ["EXTREMELY FLAMMABLE", "CONTENTS UNDER PRESSURE", "VAPOR HARMFUL", "IRRITATES EYES,", "SKIN AND RESPIRATORY TRACT"].forEach((line, i) => {
    ctx.fillText(line, c.width / 2, 1415 + i * 38);
  });

  ctx.font = "800 32px Inter, Arial, sans-serif";
  ctx.fillText("www.360spraypaint.net", c.width / 2, 1602);
  ctx.fillText("NET WT. 400ML", c.width / 2, 1660);

  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function paintDrips(ctx, color, x, y, w, count, maxLen) {
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const px = x + Math.random() * w;
    const len = 35 + Math.random() * maxLen * 9;
    const width = 7 + Math.random() * 14;
    ctx.beginPath();
    ctx.roundRect(px, y + Math.random() * 40, width, len, width / 2);
    ctx.fill();
  }
}

function makeSilverBand(ctx, w, h) {
  ctx.save();
  ctx.translate(0, 1040);
  ctx.fillStyle = "#d8d8d8";
  ctx.beginPath();
  ctx.moveTo(0, 190);
  for (let x = 0; x <= w; x += 34) {
    ctx.lineTo(x, 150 + Math.sin(x * 0.025) * 22 + Math.random() * 45);
  }
  ctx.lineTo(w, 410);
  ctx.lineTo(0, 410);
  ctx.closePath();
  ctx.fill();
  ctx.globalCompositeOperation = "multiply";
  ctx.fillStyle = "rgba(0,0,0,.18)";
  paintDrips(ctx, "#bfbfbf", 20, 190, w - 40, 42, 14);
  ctx.restore();
}

const labelTexture = makeLabelTexture();
const bodyMaterial = new THREE.MeshPhysicalMaterial({
  map: labelTexture,
  roughness: 0.42,
  metalness: 0.18,
  clearcoat: 0.45,
  clearcoatRoughness: 0.33
});

const metalMaterial = new THREE.MeshPhysicalMaterial({
  color: 0xd9d9d9,
  metalness: 0.92,
  roughness: 0.19,
  clearcoat: 0.7
});

const whitePlastic = new THREE.MeshPhysicalMaterial({
  color: 0xf5f5f2,
  roughness: 0.34,
  metalness: 0,
  transmission: 0.05
});

const blackRubber = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.42 });

const body = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 4.95, 96, 1, true), bodyMaterial);
body.rotation.y = Math.PI;
body.castShadow = true;
body.receiveShadow = true;
root.add(body);

addCanRing(0, 2.55, 1.16, 0.11, metalMaterial);
addCanRing(0, -2.55, 1.17, 0.12, metalMaterial);
addCanRing(0, 2.22, 1.19, 0.09, blackRubber);
addCanRing(0, -2.28, 1.19, 0.09, blackRubber);

const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.83, 1.12, 0.55, 96), metalMaterial);
shoulder.position.y = 2.78;
shoulder.castShadow = true;
root.add(shoulder);

const dome = new THREE.Mesh(new THREE.SphereGeometry(0.84, 96, 32, 0, Math.PI * 2, 0, Math.PI / 2), metalMaterial);
dome.position.y = 2.88;
dome.scale.y = 0.38;
dome.castShadow = true;
root.add(dome);

addCanRing(0, 3.12, 0.86, 0.09, metalMaterial);
addCanRing(0, 3.32, 0.58, 0.1, blackRubber);

const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.54, 0.66, 56), whitePlastic);
cap.position.y = 3.65;
cap.castShadow = true;
root.add(cap);

const nozzle = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.18, 0.35, 2, 2, 2), whitePlastic);
nozzle.position.set(-0.04, 4.04, 0.03);
nozzle.rotation.z = 0.08;
nozzle.castShadow = true;
root.add(nozzle);

const nozzleHole = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.22), new THREE.MeshStandardMaterial({ color: 0xd5d5d5, roughness: 0.45 }));
nozzleHole.position.set(-0.1, 4.08, 0.23);
nozzleHole.castShadow = true;
root.add(nozzleHole);

function addCanRing(x, y, radius, tube, material) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 16, 128), material);
  ring.position.set(x, y, 0);
  ring.rotation.x = Math.PI / 2;
  ring.castShadow = true;
  root.add(ring);
}

const pointer = { x: 0, y: 0 };
const target = { x: 0, y: 0 };
const baseRotation = { x: 0, y: -0.23, z: -0.26 };
let dragging = false;
let dragStart = 0;
let dragRotationY = 0;

function onPointerMove(event) {
  const rect = stage.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
  pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  target.x = pointer.x;
  target.y = pointer.y;
}

stage.addEventListener("pointermove", onPointerMove);
stage.addEventListener("pointerdown", (event) => {
  dragging = true;
  dragStart = event.clientX;
  stage.setPointerCapture(event.pointerId);
});
stage.addEventListener("pointerup", (event) => {
  dragging = false;
  stage.releasePointerCapture(event.pointerId);
});
stage.addEventListener("pointerleave", () => {
  target.x = 0;
  target.y = 0;
});
stage.addEventListener("pointermove", (event) => {
  if (!dragging) return;
  dragRotationY += (event.clientX - dragStart) * 0.003;
  dragStart = event.clientX;
});

function resize() {
  const rect = stage.getBoundingClientRect();
  renderer.setSize(rect.width, rect.height, false);
  camera.aspect = rect.width / rect.height;
  camera.updateProjectionMatrix();
}

window.addEventListener("resize", resize);
resize();

const clock = new THREE.Clock();
let firstFrameRendered = false;

function animate() {
  const t = clock.getElapsedTime();
  const desiredX = baseRotation.x - target.y * 0.16;
  const desiredY = baseRotation.y + dragRotationY + target.x * 0.18;
  root.rotation.x += (desiredX - root.rotation.x) * 0.055;
  root.rotation.y += (desiredY - root.rotation.y) * 0.045;
  root.rotation.z += (baseRotation.z - root.rotation.z) * 0.045;
  root.position.y = Math.sin(t * 1.3) * 0.045;
  redLight.intensity = 2.2 + Math.sin(t * 2) * 0.35;
  renderer.render(scene, camera);
  if (!firstFrameRendered) {
    firstFrameRendered = true;
    stage.classList.add("three-ready");
  }
  requestAnimationFrame(animate);
}

animate();
}

function initProductTabs() {
  const tabs = document.querySelectorAll(".product-tab");
  const panels = document.querySelectorAll(".product-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const category = tab.dataset.category;

      tabs.forEach((item) => {
        const isActive = item === tab;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-selected", String(isActive));
      });

      panels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.dataset.panel === category);
      });
    });
  });
}

function initWholesaleForm() {
  const form = document.querySelector("#formulario-mayoristas");
  const status = form?.querySelector(".form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "Solicitud lista. Te contactaremos para revisar volumen, producto y disponibilidad.";
    form.classList.add("is-sent");
  });
}

function initMarqueeGallery() {
  document.querySelectorAll(".marquee-track").forEach((track) => {
    if (track.dataset.marqueeReady === "true") {
      track.style.removeProperty("--marquee-distance");
    }

    const items = Array.from(track.children);
    if (!items.length) return;
    const baseItems = items.filter((item) => item.dataset.marqueeClone !== "true");
    const sourceItems = baseItems.length ? baseItems : items;

    track.querySelectorAll('[data-marquee-clone="true"]').forEach((clone) => clone.remove());

    const baseWidth = sourceItems.reduce((total, item) => total + item.getBoundingClientRect().width, 0);
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || 0);
    const setWidth = baseWidth + gap * Math.max(sourceItems.length - 1, 0);
    track.style.setProperty("--marquee-distance", `${setWidth + gap}px`);

    const minimumWidth = window.innerWidth * 3;
    while (track.scrollWidth < minimumWidth) {
      sourceItems.forEach((item) => {
        const clone = item.cloneNode(true);
        clone.dataset.marqueeClone = "true";
        clone.setAttribute("aria-hidden", "true");
        clone.querySelectorAll("img").forEach((image) => {
          image.alt = "";
        });
        track.appendChild(clone);
      });
    }

    track.dataset.marqueeReady = "true";
  });
}

function debounce(callback, wait) {
  let timeout;
  return (...args) => {
    window.clearTimeout(timeout);
    timeout = window.setTimeout(() => callback(...args), wait);
  };
}

function initStoreFinder() {
  const map = document.querySelector("#storeMap");
  const mapLink = document.querySelector("#storeMapLink");
  const activeName = document.querySelector("#activeStoreName");
  const mapCard = document.querySelector(".store-map-card");
  const stores = document.querySelectorAll(".store-item");
  if (!map || !mapLink || !activeName || !stores.length) return;
  let mapLoadTimer;

  map.addEventListener("load", () => {
    window.clearTimeout(mapLoadTimer);
    mapLoadTimer = window.setTimeout(() => {
      mapCard?.classList.remove("is-loading");
    }, 520);
  });

  stores.forEach((store) => {
    store.addEventListener("click", () => {
      const query = store.dataset.map;
      const name = store.dataset.store;
      if (!query || !name) return;

      stores.forEach((item) => item.classList.toggle("is-active", item === store));
      const encoded = encodeURIComponent(query);
      window.clearTimeout(mapLoadTimer);
      mapCard?.classList.add("is-loading");
      activeName.textContent = name;
      map.title = `Mapa de sucursal ${name}`;
      map.src = `https://www.google.com/maps?q=${encoded}&output=embed`;
      mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encoded}`;
    });
  });
}

function initMotionInteractions() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  import("https://cdn.jsdelivr.net/npm/motion@12/+esm")
    .then(({ animate, inView, stagger }) => {
      animate("header", { opacity: [0, 1], y: [-18, 0] }, { duration: 0.65, easing: "ease-out" });
      animate(".title-background-mark", { opacity: [0, 0.62], scale: [0.94, 1] }, { duration: 0.8, delay: 0.1, easing: "ease-out" });
      animate(".title-hero-art", { opacity: [0, 1], y: [28, 0], scale: [0.97, 1] }, { duration: 0.85, delay: 0.18, easing: "ease-out" });
      animate(".hero-title-copy", { opacity: [0, 1], x: [-18, 0] }, { duration: 0.6, delay: 0.42, easing: "ease-out" });
      animate(".can-poster", { opacity: [0, 1] }, { duration: 0.7, delay: 0.28, easing: "ease-out" });
      animate(".can-stage", { opacity: [0, 1], y: [18, 0] }, { duration: 0.75, delay: 0.28, easing: "ease-out" });

      animate(".drop-card, .shop-splat", { opacity: [0, 1], y: [18, 0] }, { delay: stagger(0.1, { start: 0.38 }), duration: 0.45, easing: "ease-out" });
      animate(".shop-splat img", { opacity: [0, 1], scale: [0.96, 1] }, { duration: 0.45, delay: 0.62, easing: "ease-out" });

      addMotionHover(".cart-btn, .catalog-link", animate, { y: -3, scale: 1.025 });
      addMotionHover(".product-card, .color-grid-card, .catalog-item", animate, { y: -4, scale: 1.012 });
      addMotionHover(".shop-splat", animate, { y: -4, rotate: -1.5, scale: 1.025 });

      document.querySelectorAll(".product-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          animate(tab, { scale: [0.96, 1.04, 1] }, { duration: 0.32, easing: "ease-out" });
          animate(".product-panel.is-active .product-card, .product-panel.is-active .color-grid-card", { opacity: [0, 1], y: [16, 0] }, { delay: stagger(0.06), duration: 0.38, easing: "ease-out" });
        });
      });

      inView(".products-section, .gallery-section, .wholesale-section, .stores-section, .about-section, .catalog-band", ({ target }) => {
        animate(target, { opacity: [0, 1], y: [34, 0] }, { duration: 0.65, easing: "ease-out" });
      }, { margin: "0px 0px -18% 0px" });

      inView(".gallery-tile", ({ target }) => {
        animate(target, { opacity: [0, 1], y: [22, 0], scale: [0.98, 1] }, { duration: 0.5, easing: "ease-out" });
      }, { margin: "0px 0px -12% 0px" });

      inView(".about-values article", ({ target }) => {
        animate(target, { opacity: [0, 1], y: [24, 0], rotate: [-1, 0] }, { duration: 0.5, easing: "ease-out" });
      }, { margin: "0px 0px -12% 0px" });

      document.querySelectorAll("[data-add-cart]").forEach((button) => {
        button.addEventListener("click", () => {
          animate(button, { scale: [1, 0.94, 1] }, { duration: 0.26, easing: "ease-out" });
        });
      });
    })
    .catch(() => {
      document.documentElement.classList.add("motion-unavailable");
    });
}

function addMotionHover(selector, animate, hoverState) {
  document.querySelectorAll(selector).forEach((node) => {
    node.addEventListener("pointerenter", () => {
      animate(node, hoverState, { duration: 0.12, easing: "ease-out" });
    });

    node.addEventListener("pointerleave", () => {
      animate(node, { y: 0, x: 0, scale: 1, rotate: 0 }, { duration: 0.14, easing: "ease-out" });
    });
  });
}
