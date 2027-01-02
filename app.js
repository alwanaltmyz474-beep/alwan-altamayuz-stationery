(() => {
  const CFG = window.STORE_CONFIG || {};
  const CUR = CFG.currency || "ر.س";
  const VAT_RATE = typeof CFG.vatRate === "number" ? CFG.vatRate : 0.15;
  const VAT_LABEL = CFG.vatLabel || `ضريبة القيمة المضافة (${Math.round(VAT_RATE * 100)}%)`;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  const CATEGORIES = [
    { id: "الكل", label: "الكل" },
    { id: "مدرسية", label: "أدوات مدرسية" },
    { id: "أقلام", label: "أقلام وتلوين" },
    { id: "دفاتر", label: "دفاتر وورق" },
    { id: "هندسة", label: "هندسة وعلمية" },
    { id: "فنون", label: "فنون ورسم" },
    { id: "مكتبية", label: "مكتبية وتنظيم" },
  ];

  // Product artwork SVG builder (crisp offline vector illustrations)
  function artSvg(kind, c1, c2) {
    const shapes = {
      pens: `<rect x="44" y="20" width="14" height="84" rx="7" fill="${c1}" transform="rotate(-12 51 62)"/><rect x="64" y="18" width="14" height="88" rx="7" fill="${c2}"/><rect x="84" y="22" width="14" height="82" rx="7" fill="#0F1E36" transform="rotate(11 91 63)"/><circle cx="54" cy="30" r="3" fill="#fff"/><circle cx="71" cy="28" r="3" fill="#fff"/><circle cx="88" cy="32" r="3" fill="#fff"/>`,
      notebook: `<rect x="34" y="18" width="72" height="92" rx="10" fill="${c1}"/><rect x="34" y="18" width="14" height="92" rx="6" fill="${c2}"/><rect x="56" y="34" width="38" height="8" rx="4" fill="#FAF8F4"/><rect x="56" y="50" width="30" height="6" rx="3" fill="rgba(255,255,255,0.65)"/><rect x="56" y="64" width="36" height="6" rx="3" fill="rgba(255,255,255,0.45)"/>`,
      calc: `<rect x="38" y="14" width="64" height="98" rx="12" fill="#0F1E36"/><rect x="48" y="24" width="44" height="24" rx="5" fill="#D1FAE5"/><rect x="48" y="58" width="12" height="10" rx="3" fill="${c1}"/><rect x="64" y="58" width="12" height="10" rx="3" fill="#334155"/><rect x="80" y="58" width="12" height="10" rx="3" fill="${c2}"/><rect x="48" y="74" width="12" height="10" rx="3" fill="#334155"/><rect x="64" y="74" width="12" height="10" rx="3" fill="#334155"/><rect x="80" y="74" width="12" height="26" rx="3" fill="${c1}"/><rect x="48" y="90" width="28" height="10" rx="3" fill="#334155"/>`,
      geometry: `<polygon points="28,100 112,100 28,28" fill="${c1}" opacity="0.9"/><polygon points="42,88 76,88 42,58" fill="#FAF8F4"/><line x1="78" y1="22" x2="108" y2="96" stroke="#0F1E36" stroke-width="5" stroke-linecap="round"/><line x1="78" y1="22" x2="62" y2="80" stroke="${c2}" stroke-width="5" stroke-linecap="round"/><circle cx="78" cy="22" r="7" fill="#C68B2C"/>`,
      paint: `<ellipse cx="70" cy="68" rx="44" ry="34" fill="${c2}"/><circle cx="48" cy="62" r="8" fill="#E11D48"/><circle cx="66" cy="48" r="8" fill="#C68B2C"/><circle cx="88" cy="54" r="8" fill="#0D9488"/><circle cx="92" cy="76" r="8" fill="#2563EB"/><circle cx="52" cy="82" r="6" fill="#FAF8F4"/>`,
      organizer: `<rect x="26" y="48" width="88" height="56" rx="10" fill="${c1}"/><rect x="34" y="34" width="26" height="32" rx="6" fill="${c2}"/><rect x="68" y="24" width="12" height="44" rx="5" fill="#0F1E36"/><rect x="86" y="30" width="12" height="38" rx="5" fill="#E11D48"/><line x1="26" y1="74" x2="114" y2="74" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>`,
      paper: `<rect x="36" y="26" width="68" height="82" rx="6" fill="#FFFFFF" stroke="${c1}" stroke-width="2"/><rect x="44" y="18" width="68" height="82" rx="6" fill="#FAF8F4" stroke="${c2}" stroke-width="2"/><line x1="56" y1="40" x2="98" y2="40" stroke="${c1}" stroke-width="3" stroke-linecap="round"/><line x1="56" y1="54" x2="92" y2="54" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/><line x1="56" y1="68" x2="96" y2="68" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>`,
      bag: `<rect x="34" y="32" width="72" height="76" rx="18" fill="${c1}"/><path d="M54 32C54 18 86 18 86 32" stroke="#0F1E36" stroke-width="6" fill="none"/><rect x="48" y="58" width="44" height="30" rx="8" fill="${c2}"/>`,
    };
    return `<svg viewBox="0 0 140 124" width="126" height="112" aria-hidden="true">${shapes[kind] || shapes.notebook}</svg>`;
  }

  // قائمة المنتجات (مفرّغة حالياً — ستُضاف المنتجات الحقيقية تدريجياً هنا)
  const PRODUCTS = [];

  let activeCat = "الكل";
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem("alwan_tamayuz_cart") || "[]");
  } catch (_) {
    cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem("alwan_tamayuz_cart", JSON.stringify(cart));
    } catch (_) {}
    renderCartBadge();
  }

  function fmt(n) {
    const val = Number(n) || 0;
    const str = Number.isInteger(val) ? String(val) : val.toFixed(2);
    return `${str} ${CUR}`;
  }

  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => (el.hidden = true), 2600);
  }

  function applyConfig() {
    $$("[data-config='storeName']").forEach((el) => (el.textContent = CFG.storeName || "قرطاسية ألوان التميز العلمية"));
    $$("[data-config='district']").forEach((el) => (el.textContent = CFG.district || "مخطط الرياض"));
    $("#infoAddress").textContent = CFG.addressText || "مخطط الرياض";
    $("#infoHours").textContent = CFG.hoursText || "";
    const phoneEl = $("#infoPhone");
    const waNum = (CFG.whatsappNumber || "").replace(/[^\d]/g, "");
    phoneEl.textContent = CFG.phoneDisplay || "";
    if (waNum) phoneEl.href = `tel:+${waNum}`;
    const waLink = $("#waDirectLink");
    if (waLink && waNum) {
      waLink.href = `https://wa.me/${waNum}?text=${encodeURIComponent(`السلام عليكم، أود الاستفسار من ${CFG.storeName}`)}`;
    }
    $("#mapsLink").href = CFG.mapsUrl || "#";
    const noteEl = $("#currencyNote");
    if (noteEl) noteEl.textContent = CFG.currencyNote || "";
  }

  function renderCategories() {
    const pills = $("#categoryPills");
    if (!pills) return;
    pills.innerHTML = CATEGORIES.map(
      (c) => `<button type="button" class="cat-pill ${c.id === activeCat ? "active" : ""}" data-cat="${c.id}">${c.label}</button>`
    ).join("");
    $$(".cat-pill").forEach((btn) =>
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        renderCategories();
        renderProducts();
      })
    );
  }

  function renderProducts() {
    const grid = $("#productGrid");
    if (!grid) return;
    const q = ($("#searchInput")?.value || "").trim().toLowerCase();
    const sort = $("#sortSelect")?.value || "featured";
    let list = PRODUCTS.filter((p) => (activeCat === "الكل" ? true : p.cat === activeCat));
    if (q) {
      list = list.filter((p) => (p.name + " " + p.desc + " " + p.cat).toLowerCase().includes(q));
    }
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => b.popular - a.popular);
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">لم نجد منتجات مطابقة لبحثك. جرّب كلمة أخرى أو اختر قسم "الكل".</div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (p) => `
      <article class="product-card">
        <div class="product-art" style="background:${p.bg}">
          <span class="product-badge">${p.badge}</span>
          ${p.art}
        </div>
        <div class="product-body">
          <span class="product-cat">${p.cat}</span>
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="product-foot">
            <span class="price">${p.price} <small>${CUR}</small></span>
            <button type="button" class="btn btn-primary btn-sm" data-add-id="${p.id}">أضف للسلة</button>
          </div>
        </div>
      </article>`
      )
      .join("");

    $$("[data-add-id]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const p = PRODUCTS.find((x) => x.id === btn.dataset.addId);
        if (p) addToCart({ id: p.id, name: p.name, price: p.price, meta: p.cat });
      })
    );
  }

  // Official Printing & Binding Options + Tables
  function initPrintingUI() {
    const printServices = CFG.printServices || [];
    const bindingOptions = CFG.bindingOptions || [];
    const extraServices = CFG.extraServices || [];

    $("#printServiceType").innerHTML = printServices
      .map((s) => `<option value="${s.id}">${s.label}</option>`)
      .join("");

    $("#printBinding").innerHTML = bindingOptions
      .map((b) => `<option value="${b.key}">${b.label}${b.price > 0 ? ` (${b.price} ${CUR})` : ""}</option>`)
      .join("");

    $("#printPriceTableBody").innerHTML = printServices
      .map((s) => `<tr><td>${s.short}</td><td><span class="price-badge">${s.display}</span></td></tr>`)
      .join("");

    $("#bindingPriceTableBody").innerHTML = bindingOptions
      .filter((b) => b.key !== "none")
      .map((b) => `<tr><td>${b.label}</td><td><span class="price-badge">${b.price} ${CUR}</span></td></tr>`)
      .join("");

    $("#extraServicesTableBody").innerHTML = extraServices
      .map(
        (srv) => `
        <tr>
          <td>${srv.name}<br/><small style="color:var(--muted);font-size:11px;">${srv.unit}</small></td>
          <td>
            <span class="price-badge">${srv.price} ${CUR}</span>
            <button type="button" class="srv-add-btn" data-srv-id="${srv.id}">+ أضف</button>
          </td>
        </tr>`
      )
      .join("");

    $$("[data-srv-id]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const srv = extraServices.find((x) => x.id === btn.dataset.srvId);
        if (srv) addToCart({ id: srv.id, name: srv.name, price: srv.price, meta: srv.unit });
      })
    );
  }

  function calcPrinting() {
    const printServices = CFG.printServices || [];
    const bindingOptions = CFG.bindingOptions || [];
    const srvId = $("#printServiceType").value;
    const pages = Math.max(1, parseInt($("#printPages").value || "1", 10));
    const copies = Math.max(1, parseInt($("#printCopies").value || "1", 10));
    const bindingKey = $("#printBinding").value;
    const note = ($("#printNote").value || "").trim();

    const srv = printServices.find((x) => x.id === srvId) || { short: "A4 أبيض وأسود", price: 0.1, display: "10 أوراق بريال" };
    const bindObj = bindingOptions.find((x) => x.key === bindingKey) || { label: "بدون تغليف", price: 0 };

    const printCost = Math.round(pages * copies * srv.price * 100) / 100;
    const bindCost = Math.round(bindObj.price * copies * 100) / 100;
    const subTotal = Math.round((printCost + bindCost) * 100) / 100;
    const vatAmount = Math.round(subTotal * VAT_RATE * 100) / 100;
    const grandTotal = Math.round((subTotal + vatAmount) * 100) / 100;

    $("#receiptLines").innerHTML = `
      <div class="r-line"><span>النوع</span><strong>${srv.short}</strong></div>
      <div class="r-line"><span>السعر</span><strong>${srv.display}</strong></div>
      <div class="r-line"><span>الكمية</span><strong>${pages} ورقة × ${copies} نسخة</strong></div>
      <div class="r-line"><span>تكلفة الطباعة</span><strong>${fmt(printCost)}</strong></div>
      <div class="r-line"><span>التغليف (${bindObj.label})</span><strong>${fmt(bindCost)}</strong></div>
      <div class="r-line"><span>المجموع قبل الضريبة</span><strong>${fmt(subTotal)}</strong></div>
      <div class="r-line"><span>${VAT_LABEL}</span><strong>${fmt(vatAmount)}</strong></div>
    `;
    $("#printTotal").textContent = fmt(grandTotal);

    return {
      subTotal,
      vatAmount,
      total: grandTotal,
      summary: `${srv.short} (${srv.display}) — ${pages} ورقة × ${copies} نسخة — ${bindObj.label}${note ? ` — ملاحظة: ${note}` : ""}`,
    };
  }

  ["#printServiceType", "#printPages", "#printCopies", "#printBinding", "#printNote"].forEach((s) => {
    $(s).addEventListener("input", calcPrinting);
    $(s).addEventListener("change", calcPrinting);
  });

  $("#addPrintToCartBtn").addEventListener("click", () => {
    const res = calcPrinting();
    addToCart({
      id: `print-${Date.now()}`,
      name: "طلب طباعة وتغليف مخصص",
      price: res.subTotal,
      meta: res.summary,
    });
    openCart();
  });

  $("#copyPrintOrderBtn").addEventListener("click", async () => {
    const res = calcPrinting();
    const txt = `السلام عليكم، أرغب بطلب طباعة من ${CFG.storeName}:\n${res.summary}\nالمجموع قبل الضريبة: ${fmt(res.subTotal)}\n${VAT_LABEL}: ${fmt(res.vatAmount)}\nالإجمالي شامل الضريبة: ${fmt(res.total)}`;
    try {
      await navigator.clipboard.writeText(txt);
      showToast("تم نسخ تفاصيل طلب الطباعة ✓");
    } catch (_) {
      showToast("تعذر النسخ التلقائي — يمكنك إضافته للسلة.");
    }
  });

  // Cart
  function addToCart(item) {
    const existing = cart.find((x) => x.id === item.id);
    if (existing) existing.qty += 1;
    else cart.push({ ...item, qty: 1 });
    saveCart();
    renderCart();
    showToast(`تمت إضافة "${item.name}" إلى السلة ✓`);
  }

  function renderCartBadge() {
    const count = cart.reduce((sum, x) => sum + x.qty, 0);
    $("#cartCount").textContent = String(count);
  }

  function renderCart() {
    const box = $("#cartItems");
    if (!cart.length) {
      box.innerHTML = `<div class="empty-state" style="padding:28px 14px;">السلة فارغة حالياً.<br/>أضف منتجات أو طلب طباعة لتبدأ.</div>`;
      if ($("#cartPreTax")) $("#cartPreTax").textContent = fmt(0);
      if ($("#cartVat")) $("#cartVat").textContent = fmt(0);
      $("#cartSubtotal").textContent = fmt(0);
      return;
    }

    let subTotal = 0;
    box.innerHTML = cart
      .map((item, idx) => {
        const sub = Math.round(item.price * item.qty * 100) / 100;
        subTotal += sub;
        return `
        <div class="cart-item">
          <div>
            <h4>${item.name}</h4>
            <small>${item.meta || ""}</small>
            <div class="qty-ctrl">
              <button type="button" data-dec="${idx}">-</button>
              <strong>${item.qty}</strong>
              <button type="button" data-inc="${idx}">+</button>
            </div>
          </div>
          <div style="text-align:left;">
            <strong>${fmt(sub)}</strong><br/>
            <button type="button" class="remove-btn" data-rem="${idx}">حذف</button>
          </div>
        </div>`;
      })
      .join("");

    subTotal = Math.round(subTotal * 100) / 100;
    const vat = Math.round(subTotal * VAT_RATE * 100) / 100;
    const grand = Math.round((subTotal + vat) * 100) / 100;
    if ($("#cartPreTax")) $("#cartPreTax").textContent = fmt(subTotal);
    if ($("#cartVat")) $("#cartVat").textContent = fmt(vat);
    $("#cartSubtotal").textContent = fmt(grand);

    $$("[data-inc]").forEach((b) =>
      b.addEventListener("click", () => {
        cart[+b.dataset.inc].qty += 1;
        saveCart();
        renderCart();
      })
    );
    $$("[data-dec]").forEach((b) =>
      b.addEventListener("click", () => {
        const i = +b.dataset.dec;
        cart[i].qty -= 1;
        if (cart[i].qty <= 0) cart.splice(i, 1);
        saveCart();
        renderCart();
      })
    );
    $$("[data-rem]").forEach((b) =>
      b.addEventListener("click", () => {
        cart.splice(+b.dataset.rem, 1);
        saveCart();
        renderCart();
      })
    );
  }

  function buildOrderText() {
    const customer = ($("#orderCustomer").value || "").trim();
    const lines = cart.map((x) => `• ${x.name} (×${x.qty}) — ${fmt(x.price * x.qty)}${x.meta && x.id.startsWith("print-") ? `\n  ${x.meta}` : ""}`);
    const subTotal = Math.round(cart.reduce((s, x) => s + x.price * x.qty, 0) * 100) / 100;
    const vat = Math.round(subTotal * VAT_RATE * 100) / 100;
    const grand = Math.round((subTotal + vat) * 100) / 100;
    return `السلام عليكم، طلب جديد من موقع ${CFG.storeName} (${CFG.district}):\n${customer ? `العميل: ${customer}\n` : ""}\n${lines.join("\n")}\n\nالمجموع قبل الضريبة: ${fmt(subTotal)}\n${VAT_LABEL}: ${fmt(vat)}\nالإجمالي شامل الضريبة: ${fmt(grand)}`;
  }

  function openCart() {
    renderCart();
    $("#cartBackdrop").hidden = false;
    $("#cartDrawer").hidden = false;
  }

  function closeCart() {
    $("#cartBackdrop").hidden = true;
    $("#cartDrawer").hidden = true;
  }

  $("#openCartBtn").addEventListener("click", openCart);
  $("#closeCartBtn").addEventListener("click", closeCart);
  $("#cartBackdrop").addEventListener("click", closeCart);
  $("#clearCartBtn").addEventListener("click", () => {
    cart = [];
    saveCart();
    renderCart();
  });

  $("#copyCartBtn").addEventListener("click", async () => {
    if (!cart.length) return showToast("السلة فارغة أولاً.");
    try {
      await navigator.clipboard.writeText(buildOrderText());
      showToast("تم نسخ نص الطلب كاملاً ✓");
    } catch (_) {
      showToast("تعذر النسخ التلقائي.");
    }
  });

  $("#whatsappCheckoutBtn").addEventListener("click", async () => {
    if (!cart.length) return showToast("أضف منتجاً أو طلب طباعة للسلة أولاً.");
    const msg = buildOrderText();
    const num = (CFG.whatsappNumber || "").replace(/[^\d]/g, "");
    if (num) {
      window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    } else {
      try {
        await navigator.clipboard.writeText(msg);
      } catch (_) {}
      showToast("تم نسخ الطلب! أضف رقم الواتساب داخل config.js لتفعيل الإرسال المباشر.");
    }
  });

  // Search / sort / footer category jumps
  $("#searchInput")?.addEventListener("input", renderProducts);
  $("#sortSelect")?.addEventListener("change", renderProducts);
  $$("[data-jump-cat]").forEach((a) =>
    a.addEventListener("click", () => {
      activeCat = a.dataset.jumpCat;
      renderCategories();
      renderProducts();
    })
  );

  // Mobile menu
  $("#mobileMenuBtn").addEventListener("click", () => {
    $("#mainNav").classList.toggle("open");
  });
  $$("#mainNav a").forEach((a) => a.addEventListener("click", () => $("#mainNav").classList.remove("open")));

  // Contact form
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#cName").value.trim();
    const phone = $("#cPhone").value.trim();
    const message = $("#cMessage").value.trim();
    const fullMsg = `رسالة جديدة لـ ${CFG.storeName}:\nالاسم: ${name}\nالجوال: ${phone || "غير محدد"}\nالطلب: ${message}`;
    const num = (CFG.whatsappNumber || "").replace(/[^\d]/g, "");
    const ok = $("#contactSuccess");
    ok.hidden = false;
    if (num) {
      ok.textContent = "تم تجهيز رسالتك! سيتم فتح واتساب لإرسالها الآن.";
      window.open(`https://wa.me/${num}?text=${encodeURIComponent(fullMsg)}`, "_blank", "noopener");
    } else {
      navigator.clipboard?.writeText(fullMsg).catch(() => {});
      ok.textContent = "تم تجهيز ونسخ رسالتك بنجاح! أضف رقم واتساب القرطاسية داخل config.js لتفعيل الإرسال المباشر.";
    }
    e.target.reset();
  });

  // Init
  applyConfig();
  renderCategories();
  renderProducts();
  initPrintingUI();
  calcPrinting();
  renderCartBadge();
})();
