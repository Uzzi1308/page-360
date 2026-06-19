(function () {
  const STORAGE_KEY = "spray360.cart";
  const currencyFormatter = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0
  });

  function readCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeCart(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    renderCart();
  }

  function getCount(items = readCart()) {
    return items.reduce((total, item) => total + Number(item.qty || 0), 0);
  }

  function getTotal(items = readCart()) {
    return items.reduce((total, item) => total + Number(item.price || 0) * Number(item.qty || 0), 0);
  }

  function normalizeItem(item) {
    const name = item.name || "Producto 360";
    const meta = item.meta || "";
    const id = item.id || `${name}-${meta}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return {
      id,
      name,
      meta,
      image: item.image || "",
      colorHex: item.colorHex || "",
      price: Number(item.price || 0),
      qty: Math.max(1, Number(item.qty || 1))
    };
  }

  function addItem(item) {
    const nextItem = normalizeItem(item);
    const items = readCart();
    const existing = items.find((entry) => entry.id === nextItem.id);

    if (existing) {
      existing.qty += nextItem.qty;
    } else {
      items.push(nextItem);
    }

    writeCart(items);
    openCart();
    return nextItem;
  }

  function updateQty(id, delta) {
    const items = readCart()
      .map((item) => item.id === id ? { ...item, qty: Number(item.qty || 0) + delta } : item)
      .filter((item) => item.qty > 0);
    writeCart(items);
  }

  function removeItem(id) {
    writeCart(readCart().filter((item) => item.id !== id));
  }

  function clearCart() {
    writeCart([]);
  }

  function prepareQuote() {
    const items = readCart();
    if (!items.length) {
      window.location.href = "./catalogo.html";
      return;
    }

    const summary = [
      "Solicitud de cotizacion 360 Spray Paint",
      "",
      ...items.map((item) => `- ${item.qty} x ${item.name}${item.meta ? ` (${item.meta})` : ""}`)
    ].join("\n");

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(summary).then(() => {
        window.alert("Pedido copiado. Puedes pegarlo en tu mensaje de cotizacion.");
      }).catch(() => {
        window.prompt("Copia tu pedido:", summary);
      });
      return;
    }

    window.prompt("Copia tu pedido:", summary);
  }

  function ensureCartDrawer() {
    if (document.querySelector("#cartDrawer")) return;

    const drawer = document.createElement("aside");
    drawer.id = "cartDrawer";
    drawer.className = "cart-drawer";
    drawer.setAttribute("aria-hidden", "true");
    drawer.innerHTML = `
      <div class="cart-drawer-backdrop" data-cart-close></div>
      <section class="cart-drawer-panel" role="dialog" aria-modal="true" aria-label="Carrito de compra">
        <header>
          <div>
            <span>Carrito</span>
            <strong><span data-cart-count>0</span> productos</strong>
          </div>
          <button type="button" data-cart-close aria-label="Cerrar carrito">&times;</button>
        </header>
        <div class="cart-drawer-list" data-cart-list></div>
        <footer>
          <div class="cart-total">
            <span>Total estimado</span>
            <strong data-cart-total>$0</strong>
          </div>
          <button type="button" class="cart-checkout">Continuar cotizacion</button>
          <button type="button" class="cart-clear" data-cart-clear>Vaciar carrito</button>
        </footer>
      </section>
    `;

    document.body.appendChild(drawer);
    drawer.addEventListener("click", (event) => {
      const closeTrigger = event.target.closest("[data-cart-close]");
      const clearTrigger = event.target.closest("[data-cart-clear]");
      const checkoutTrigger = event.target.closest(".cart-checkout");
      const qtyTrigger = event.target.closest("[data-cart-qty]");
      const removeTrigger = event.target.closest("[data-cart-remove]");

      if (closeTrigger) closeCart();
      if (clearTrigger) clearCart();
      if (checkoutTrigger) prepareQuote();
      if (qtyTrigger) updateQty(qtyTrigger.dataset.cartId, Number(qtyTrigger.dataset.cartQty));
      if (removeTrigger) removeItem(removeTrigger.dataset.cartId);
    });
  }

  function openCart() {
    ensureCartDrawer();
    const drawer = document.querySelector("#cartDrawer");
    drawer?.classList.add("is-open");
    drawer?.setAttribute("aria-hidden", "false");
  }

  function closeCart() {
    const drawer = document.querySelector("#cartDrawer");
    drawer?.classList.remove("is-open");
    drawer?.setAttribute("aria-hidden", "true");
  }

  function renderCart() {
    ensureCartDrawer();
    const items = readCart();
    const count = getCount(items);

    document.querySelectorAll("[data-cart-count], #cartCount").forEach((node) => {
      node.textContent = count;
    });

    document.querySelectorAll(".cart-btn").forEach((button) => {
      button.classList.toggle("has-items", count > 0);
    });

    const list = document.querySelector("[data-cart-list]");
    const total = document.querySelector("[data-cart-total]");
    if (total) total.textContent = getTotal(items) ? currencyFormatter.format(getTotal(items)) : "Por cotizar";
    if (!list) return;

    if (!items.length) {
      list.innerHTML = `
        <div class="cart-empty">
          <strong>Tu carrito esta vacio</strong>
          <span>Agrega aerosoles, valvulas o colores desde el catalogo.</span>
        </div>
      `;
      return;
    }

    list.innerHTML = items.map((item) => `
      <article class="cart-line">
        <div class="cart-line-media">
          ${item.image ? `<img src="${item.image}" alt="">` : `<span style="--swatch:${item.colorHex || "#d80d0d"}"></span>`}
        </div>
        <div class="cart-line-copy">
          <strong>${escapeHtml(item.name)}</strong>
          ${item.meta ? `<span>${escapeHtml(item.meta)}</span>` : ""}
          <div class="cart-line-actions">
            <button type="button" data-cart-qty="-1" data-cart-id="${escapeHtml(item.id)}">&minus;</button>
            <output>${item.qty}</output>
            <button type="button" data-cart-qty="1" data-cart-id="${escapeHtml(item.id)}">+</button>
            <button type="button" data-cart-remove data-cart-id="${escapeHtml(item.id)}">Eliminar</button>
          </div>
        </div>
      </article>
    `).join("");
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function initCartUI() {
    ensureCartDrawer();
    renderCart();

    document.querySelectorAll(".cart-btn, .cart-status").forEach((trigger) => {
      trigger.setAttribute("role", trigger.tagName === "BUTTON" ? "button" : "button");
      trigger.setAttribute("tabindex", trigger.getAttribute("tabindex") || "0");
      trigger.addEventListener("click", openCart);
      trigger.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        openCart();
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeCart();
    });
  }

  window.ShopCart = {
    addItem,
    clearCart,
    closeCart,
    getCount,
    openCart,
    readCart,
    renderCart,
    removeItem,
    updateQty
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCartUI);
  } else {
    initCartUI();
  }
})();
