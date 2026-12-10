/* Laffora storefront — vanilla JS, no build step */
(() => {
  const C = window.LAFFORA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const IMG = id => `assets/img/products/${id}-800.webp`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  /* ---------- i18n ---------- */
  const EN = {
    skip: "Skip to content", menu: "Menu", cart: "Gift bag",
    nav_shop: "Shop", nav_occasions: "Occasions", nav_custom: "Design yours", nav_story: "Our story", nav_faq: "FAQ", nav_how: "How to order",
    hero_eyebrow: "Handmade to order in Egypt",
    hero_title: "Made by hand…<br><em>for someone on your mind</em>",
    hero_sub: "Chenille flowers that never wilt, glowing flower lamps, keepsake frames and crochet. Every piece is made for you, in the colours and words you choose.",
    hero_cta: "Find their gift", hero_cta2: "Design a custom gift",
    t1: "Handmade", t1s: "Each piece is made when you order", t2: "Your colours, your words", t2s: "Pick the palette, write the card",
    t3: "Flowers that last", t3s: "A keepsake for years", t4: "All of Egypt", t4s: "Delivered to the door",
    cats_eyebrow: "Shop by kind", cats_title: "Find the gift that's so them",
    shop_eyebrow: "The shop", shop_title: "Most loved", shop_note: "Prices in Egyptian pounds. Every piece can be made in your colours.",
    occ_eyebrow: "For every occasion", occ_title: "Tell us the moment. We'll do the rest.",
    cu_eyebrow: "Design yours", cu_title: "A gift nobody else has", cu_sub: "Pick the kind, the colours and the words on the card. We'll send you a sketch before we start.",
    cu_type: "1. Kind of gift", cu_colors: "2. Colours (up to 3)", cu_occ: "3. Occasion", cu_msg: "4. Card message",
    cu_msg_ph: "e.g. Happy birthday to my favourite person 🤍", cu_send: "Send my design on WhatsApp", cu_pv_default: "Your words will appear here…",
    how_eyebrow: "How to order", how_title: "Four steps to their door",
    s1: "Choose your gift", s1p: "From the shop, or design one in your colours.", s2: "Send us the order", s2p: "One tap sends every detail to us on WhatsApp.",
    s3: "Confirm with a deposit", s3p: "50% now, the rest on delivery. We send a photo before wrapping.", s4: "Receive and smile", s4p: "Wrapped and delivered to any governorate.",
    n1: "Deposit", n1p: "Orders are confirmed with a 50% deposit so we can start. Rush orders may need full payment.",
    n2: "Shipping", n2p: "We deliver across Egypt. Cost and timing depend on the governorate and are confirmed when you order.",
    n3: "Making time", n3p: "Most gifts are ready in 3–7 days. Tell us if your date is close and we'll try to make it.",
    st_eyebrow: "Our story", st_title: "Someone in every fold",
    st_p1: "Laffora started with a simple idea: the best gift is the one that shows you thought about the person. So every flower is shaped by hand and every ribbon tied to fit the story.",
    st_p2: "Nothing sits on a shelf. We listen first, choose the colours together, and send you a photo before the gift leaves us.",
    st_cta: "See our work on Instagram",
    faq_eyebrow: "FAQ", faq_title: "Before you ask", faq_sub: "Can't find your question? Message us on WhatsApp.",
    cta_title: "Someone on your mind right now?", cta_sub: "Tell us who and what for, and we'll suggest the gift.", cta_wa: "Chat on WhatsApp", cta_ig: "Instagram",
    f_about: "Handmade flowers and gifts, made to order in Egypt.",
    m_colors: "Colours you'd like (optional)", m_colors_ph: "e.g. pink and white", m_card: "Card message (optional)",
    add: "Add to bag", order_now: "Order it now on WhatsApp",
    cart_title: "Gift bag", subtotal: "Total", ship_note: "Shipping depends on the governorate and is confirmed with you.",
    f_name: "Name", f_phone: "Mobile number", f_gov: "Governorate", f_date: "Needed by (optional)", f_notes: "Notes",
    send_wa: "Send order on WhatsApp", copy_ig: "Copy order for Instagram"
  };
  const AR = {}; // filled from the HTML on load
  const UI = {
    ar: { all: "الكل", best: "الأكثر طلباً", quick: "أضف للسلة", added: "اتضافت للسلة 🤍", empty: "السلة لسه فاضية", emptyCta: "اختار هدية",
      deposit: p => `العربون (${p}٪)`, colors: "الألوان", card: "الكارت", remove: "شيل", copied: "اتنسخ الطلب، ابعته لنا على انستجرام",
      pick: "اختار نوع الهدية الأول", fill: "كمّل الاسم والموبايل والمحافظة", gov: "اختار المحافظة", items: n => `${n} قطعة`,
      faq: [
        ["الورد بيدبل؟", "لأ، الورد معمول بالشنيل والكروشيه فبيفضل زي ما هو سنين. بعيد عن المية والشمس المباشرة."],
        ["أقدر أغيّر الألوان؟", "أيوه، كل منتج بيتعمل بالطلب فتقدر تختار الألوان وكلام الكارت، ونبعتلك صورة قبل التغليف."],
        ["الطلب بياخد قد إيه؟", "أغلب الطلبات من ٣ لـ٧ أيام شغل، وبعدها الشحن حسب المحافظة."],
        ["بتوصلوا فين؟", "لكل محافظات مصر. مصاريف الشحن ومدته بنأكدها معاك وقت الطلب."],
        ["إزاي أدفع؟", "بنأكد الطلب بعربون ٥٠٪ (إنستاباي أو فودافون كاش)، والباقي عند الاستلام."],
        ["ممكن أطلب حاجة مش موجودة؟", "أكيد. ابعتلنا صورة أو فكرة من قسم «صمّم هديتك» وهنقولك نقدر نعملها إزاي."]
      ] },
    en: { all: "All", best: "Most loved", quick: "Add to bag", added: "Added to your bag 🤍", empty: "Your bag is empty", emptyCta: "Find a gift",
      deposit: p => `Deposit (${p}%)`, colors: "Colours", card: "Card", remove: "Remove", copied: "Order copied. Send it to us on Instagram",
      pick: "Pick a kind of gift first", fill: "Please add your name, mobile and governorate", gov: "Choose governorate", items: n => `${n} items`,
      faq: [
        ["Do the flowers wilt?", "No. They're made of chenille and crochet, so they stay as they are for years. Keep them away from water and direct sun."],
        ["Can I change the colours?", "Yes. Everything is made to order, so you choose the colours and the card, and we send a photo before wrapping."],
        ["How long does it take?", "Most orders take 3–7 working days, then shipping depends on your governorate."],
        ["Where do you deliver?", "All governorates in Egypt. Shipping cost and time are confirmed when you order."],
        ["How do I pay?", "A 50% deposit confirms the order (InstaPay or Vodafone Cash); the rest is paid on delivery."],
        ["Can I order something that's not listed?", "Of course. Send us a photo or idea from “Design yours” and we'll tell you how we can make it."]
      ] }
  };
  const COLORS = [
    { c: "#E8A9B5", ar: "بينك", en: "Pink" }, { c: "#F7EFE5", ar: "أوف وايت", en: "Ivory", tick: "#341D2E" },
    { c: "#B9A2CF", ar: "ليلك", en: "Lilac" }, { c: "#7A1F35", ar: "بورجندي", en: "Burgundy" },
    { c: "#C8323C", ar: "أحمر", en: "Red" }, { c: "#F1D36B", ar: "أصفر", en: "Yellow" },
    { c: "#9FB8D8", ar: "بيبي بلو", en: "Baby blue" }, { c: "#7F9A6A", ar: "أخضر زيتي", en: "Sage" },
    { c: "#FFFFFF", ar: "أبيض", en: "White", tick: "#341D2E" }, { c: "#2B2B2B", ar: "أسود", en: "Black" }
  ];

  const state = {
    lang: localStorage.getItem("lf-lang") || "ar",
    filter: "all",
    cart: JSON.parse(localStorage.getItem("lf-cart") || "[]"),
    build: { type: null, colors: [], occ: null },
    modal: null, qty: 1
  };
  const L = () => state.lang;
  const u = () => UI[L()];
  const tx = o => o[L()];
  const pName = p => L() === "ar" ? p.ar : p.en;
  const catOf = id => C.categories.find(c => c.id === id);
  const money = n => new Intl.NumberFormat(L() === "ar" ? "ar-EG" : "en-EG", { style: "currency", currency: "EGP", maximumFractionDigits: 0 }).format(n);
  const waLink = text => `https://wa.me/${C.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
  const igLink = `https://instagram.com/${C.instagram}`;
  const save = () => localStorage.setItem("lf-cart", JSON.stringify(state.cart));

  /* ---------- toast ---------- */
  let tt;
  const toast = msg => { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2600); };

  /* ---------- language ---------- */
  function applyLang() {
    const lang = L();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(el => { const k = el.dataset.i18n; el.innerHTML = lang === "ar" ? AR[k] : (EN[k] ?? AR[k]); });
    $$("[data-i18n-ph]").forEach(el => { const k = el.dataset.i18nPh; el.placeholder = lang === "ar" ? AR["ph_" + k] : EN[k]; });
    $$("[data-i18n-aria]").forEach(el => { const k = el.dataset.i18nAria; el.setAttribute("aria-label", lang === "ar" ? AR["aria_" + k] : EN[k]); });
    const lb = $("#lang-btn"); lb.textContent = lang === "ar" ? "EN" : "عربي"; lb.lang = lang === "ar" ? "en" : "ar";
    document.title = lang === "ar" ? "لافورا | ورد وهدايا هاند ميد" : "Laffora | Handmade flowers & gifts";
    splitTitle(); renderAll();
  }

  /* ---------- hero ---------- */
  const SLIDES = ["plum-tulips", "seasonal-ribbon", "ivory-gift", "artisan-studio"];
  let slide = 0, slideTimer;
  function renderHero() {
    const d = L() === "ar" ? "rtl" : "ltr";
    $("#hero-slides").innerHTML = SLIDES.map((s, i) => `<picture class="${i === slide ? "on" : ""}">
      <source media="(max-width:767px)" srcset="assets/img/hero/${s}-mobile.webp">
      <source media="(min-width:1400px)" srcset="assets/img/hero/${s}-${d}-1920.webp">
      <img src="assets/img/hero/${s}-${d}-1280.webp" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} width="1280" height="720"></picture>`).join("");
    $("#hero-dots").innerHTML = SLIDES.map((_, i) => `<li><button type="button" class="${i === slide ? "on" : ""}" aria-label="${i + 1}"></button></li>`).join("");
    $$("#hero-dots button").forEach((b, i) => b.onclick = () => goSlide(i));
  }
  function goSlide(i) {
    slide = (i + SLIDES.length) % SLIDES.length;
    $$("#hero-slides picture").forEach((p, j) => p.classList.toggle("on", j === slide));
    $$("#hero-dots button").forEach((b, j) => { b.classList.remove("on"); if (j === slide) { void b.offsetWidth; b.classList.add("on"); } });
    clearInterval(slideTimer); slideTimer = setInterval(() => goSlide(slide + 1), 6000);
  }
  function splitTitle() {
    const h = $("#hero-title"); let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) frag.append(w);
          else { const s = document.createElement("span"); s.className = "w"; s.style.setProperty("--i", i++); s.textContent = w; frag.append(s); }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== "BR") walk(n);
    });
    walk(h);
    const hero = $(".hero"); hero.classList.remove("ready"); requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add("ready")));
  }

  /* ---------- categories ---------- */
  function renderCats() {
    $("#cat-rail").innerHTML = C.categories.map((c, i) => {
      const first = C.products.find(p => p.cat === c.id);
      const n = C.products.filter(p => p.cat === c.id).length;
      return `<a class="cat reveal" style="--d:${i * 60}ms" href="#shop" data-cat="${c.id}">
        <img class="ph" src="${IMG(first.id)}" alt="" loading="lazy" width="800" height="1000">
        <div class="cat-body"><img src="assets/img/deco/${c.icon}.svg" alt=""><b>${tx(c)}</b><small>${u().items(n)}</small></div></a>`;
    }).join("");
    $$("#cat-rail .cat").forEach(a => a.onclick = () => { state.filter = a.dataset.cat; renderShop(); });
  }

  /* ---------- shop ---------- */
  function renderShop() {
    const tabs = [{ id: "all", label: u().all }, ...C.categories.map(c => ({ id: c.id, label: tx(c) }))];
    $("#filters").innerHTML = tabs.map(t => `<button type="button" role="tab" data-f="${t.id}" aria-selected="${state.filter === t.id}">${t.label}</button>`).join("");
    $$("#filters button").forEach(b => b.onclick = () => { state.filter = b.dataset.f; renderShop(); });
    $("#shop h2").textContent = state.filter === "all" ? (L() === "ar" ? AR.shop_title : EN.shop_title) : tx(catOf(state.filter));
    let list = state.filter === "all" ? [...C.products].sort((a, b) => (b.best | 0) - (a.best | 0)) : C.products.filter(p => p.cat === state.filter);
    $("#grid").innerHTML = list.map((p, i) => `
      <article class="card enter" style="--i:${i}">
        <div class="card-media"><button class="card-img" type="button" data-open="${p.id}" aria-label="${esc(pName(p))}">
          ${p.best ? `<span class="badge">${u().best}</span>` : ""}
          <img src="${IMG(p.id)}" alt="${esc(pName(p))}" loading="lazy" width="800" height="1000">
        </button>
        <button class="quick" type="button" data-add="${p.id}"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>${u().quick}</button></div>
        <div class="card-body">
          <div><h3><button type="button" data-open="${p.id}">${esc(pName(p))}</button></h3><span class="card-cat">${tx(catOf(p.cat))}</span></div>
          <span class="price">${money(p.price)}${p.old ? `<s>${money(p.old)}</s>` : ""}</span>
        </div>
      </article>`).join("");
    $$("#grid [data-open]").forEach(b => b.onclick = () => openModal(b.dataset.open));
    $$("#grid [data-add]").forEach(b => b.onclick = () => addToCart(b.dataset.add, 1));
  }

  /* ---------- occasions ---------- */
  function renderOcc() {
    $("#occ-rail").innerHTML = C.occasions.map(o => `<button class="occ" type="button" data-occ="${o.id}">
      <img src="assets/img/occ/${o.id}-social-portrait.webp" alt="" loading="lazy" width="1080" height="1350">
      <span>${tx(o)}<svg viewBox="0 0 24 24"><path d="M19 12H5m6-6-6 6 6 6"/></svg></span></button>`).join("");
    $$("#occ-rail .occ").forEach(b => b.onclick = () => {
      state.build.occ = b.dataset.occ; renderBuilder(); $("#custom").scrollIntoView({ behavior: "smooth" });
    });
  }
  const scrollRail = dir => { const r = $("#occ-rail"); const rtl = L() === "ar"; r.scrollBy({ left: dir * (rtl ? -1 : 1) * r.clientWidth * .7, behavior: "smooth" }); };

  /* ---------- custom builder ---------- */
  function renderBuilder() {
    const b = state.build;
    $("#b-type").innerHTML = C.categories.map(c => `<button type="button" data-v="${c.id}" aria-pressed="${b.type === c.id}">${tx(c)}</button>`).join("");
    $("#b-colors").innerHTML = COLORS.map((c, i) => `<button type="button" data-v="${i}" style="--c:${c.c};${c.tick ? "--tick:" + c.tick : ""}" aria-pressed="${b.colors.includes(i)}" aria-label="${tx(c)}" title="${tx(c)}"></button>`).join("");
    $("#b-occ").innerHTML = C.occasions.map(o => `<button type="button" data-v="${o.id}" aria-pressed="${b.occ === o.id}">${tx(o)}</button>`).join("");
    $$("#b-type button").forEach(x => x.onclick = () => { b.type = x.dataset.v; renderBuilder(); });
    $$("#b-colors button").forEach(x => x.onclick = () => {
      const v = +x.dataset.v; const k = b.colors.indexOf(v);
      if (k > -1) b.colors.splice(k, 1); else { if (b.colors.length >= 3) b.colors.shift(); b.colors.push(v); }
      renderBuilder();
    });
    $$("#b-occ button").forEach(x => x.onclick = () => { b.occ = b.occ === x.dataset.v ? null : x.dataset.v; renderBuilder(); });
    // preview
    const img = $("#pv-img"); const first = b.type ? C.products.find(p => p.cat === b.type) : C.products[0];
    if (!img.src.endsWith(IMG(first.id))) { img.classList.add("swap"); setTimeout(() => { img.src = IMG(first.id); img.onload = () => img.classList.remove("swap"); }, 250); }
    $("#pv-dots").innerHTML = b.colors.map(i => `<i style="--c:${COLORS[i].c}"></i>`).join("");
    $("#pv-occ").textContent = b.occ ? tx(C.occasions.find(o => o.id === b.occ)) : "";
    updateMsg();
  }
  function updateMsg() {
    const v = $("#b-msg").value.trim(); const m = $("#pv-msg");
    $("#b-count").textContent = $("#b-msg").value.length;
    m.textContent = v || (L() === "ar" ? AR.cu_pv_default : EN.cu_pv_default);
    m.classList.toggle("empty", !v);
  }
  function sendBuilder(e) {
    e.preventDefault();
    const b = state.build;
    if (!b.type) { toast(u().pick); $("#b-type").scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    const ar = L() === "ar";
    const lines = [
      ar ? "أهلاً لافورا 🤍 عايز/ة أصمم هدية مخصوص:" : "Hi Laffora 🤍 I'd like a custom gift:",
      `• ${ar ? "النوع" : "Kind"}: ${tx(catOf(b.type))}`,
      b.colors.length ? `• ${ar ? "الألوان" : "Colours"}: ${b.colors.map(i => tx(COLORS[i])).join("، ")}` : "",
      b.occ ? `• ${ar ? "المناسبة" : "Occasion"}: ${tx(C.occasions.find(o => o.id === b.occ))}` : "",
      $("#b-msg").value.trim() ? `• ${ar ? "كلام الكارت" : "Card"}: «${$("#b-msg").value.trim()}»` : ""
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  }

  /* ---------- modal ---------- */
  function openModal(id) {
    const p = C.products.find(x => x.id === id); state.modal = p; state.qty = 1;
    $("#m-img").src = IMG(p.id); $("#m-img").alt = pName(p);
    $("#m-cat").textContent = tx(catOf(p.cat));
    $("#m-title").textContent = pName(p);
    $("#m-price").innerHTML = money(p.price) + (p.old ? ` <s>${money(p.old)}</s>` : "");
    $("#m-desc").textContent = L() === "ar" ? p.dAr : p.dEn;
    $("#m-colors").value = ""; $("#m-card").value = ""; $("#m-qty").textContent = 1;
    $("#modal").showModal();
  }
  const closeModal = () => $("#modal").close();

  /* ---------- cart ---------- */
  function addToCart(id, qty, colors = "", card = "") {
    const ex = state.cart.find(l => l.id === id && l.colors === colors && l.card === card);
    if (ex) ex.qty += qty; else state.cart.push({ id, qty, colors, card });
    save(); renderCart(); toast(u().added);
    const c = $("#cart-count"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
  }
  function renderCart() {
    const n = state.cart.reduce((a, l) => a + l.qty, 0);
    const cc = $("#cart-count"); cc.hidden = !n; cc.textContent = n;
    const lines = $("#cart-lines");
    if (!state.cart.length) {
      lines.innerHTML = `<div class="empty-cart"><img src="assets/img/deco/gift-box.svg" alt=""><p>${u().empty}</p><br><a class="btn btn-dark" href="#shop" data-close-cart>${u().emptyCta}</a></div>`;
      $("#cart-form").hidden = true;
    } else {
      lines.innerHTML = state.cart.map((l, i) => {
        const p = C.products.find(x => x.id === l.id);
        return `<div class="line"><img src="${IMG(p.id)}" alt="">
          <div><h3>${esc(pName(p))}</h3>
            ${l.colors ? `<small>${u().colors}: ${esc(l.colors)}</small>` : ""}${l.card ? `<small>${u().card}: «${esc(l.card)}»</small>` : ""}
            <div class="qty"><button type="button" data-dec="${i}" aria-label="-">−</button><output>${l.qty}</output><button type="button" data-inc="${i}" aria-label="+">+</button></div></div>
          <div style="text-align:end"><span class="price">${money(p.price * l.qty)}</span><br><button class="rm" type="button" data-rm="${i}">${u().remove}</button></div></div>`;
      }).join("");
      $("#cart-form").hidden = false;
      const total = state.cart.reduce((a, l) => a + C.products.find(x => x.id === l.id).price * l.qty, 0);
      $("#c-total").textContent = money(total);
      $("#c-dep-label").textContent = u().deposit(C.depositPercent);
      $("#c-dep").textContent = money(Math.ceil(total * C.depositPercent / 100));
    }
    $$("[data-inc]").forEach(b => b.onclick = () => { state.cart[b.dataset.inc].qty++; save(); renderCart(); });
    $$("[data-dec]").forEach(b => b.onclick = () => { const l = state.cart[b.dataset.dec]; if (--l.qty < 1) state.cart.splice(b.dataset.dec, 1); save(); renderCart(); });
    $$("[data-rm]").forEach(b => b.onclick = () => { state.cart.splice(b.dataset.rm, 1); save(); renderCart(); });
    $$("#cart-lines [data-close-cart]").forEach(b => b.onclick = closeCart);
  }
  function orderText() {
    const ar = L() === "ar";
    const total = state.cart.reduce((a, l) => a + C.products.find(x => x.id === l.id).price * l.qty, 0);
    const out = [ar ? "أهلاً لافورا 🤍 عايز/ة أطلب:" : "Hi Laffora 🤍 I'd like to order:", ""];
    state.cart.forEach(l => {
      const p = C.products.find(x => x.id === l.id);
      out.push(`• ${pName(p)} × ${l.qty} — ${money(p.price * l.qty)}`);
      if (l.colors) out.push(`   ${u().colors}: ${l.colors}`);
      if (l.card) out.push(`   ${u().card}: «${l.card}»`);
    });
    out.push("", `${ar ? "الإجمالي" : "Total"}: ${money(total)}`, `${u().deposit(C.depositPercent)}: ${money(Math.ceil(total * C.depositPercent / 100))}`, "");
    out.push(`${ar ? "الاسم" : "Name"}: ${$("#c-name").value.trim()}`);
    out.push(`${ar ? "الموبايل" : "Mobile"}: ${$("#c-phone").value.trim()}`);
    out.push(`${ar ? "المحافظة" : "Governorate"}: ${$("#c-gov").value}`);
    if ($("#c-date").value) out.push(`${ar ? "محتاجها يوم" : "Needed by"}: ${$("#c-date").value}`);
    if ($("#c-notes").value.trim()) out.push(`${ar ? "ملاحظات" : "Notes"}: ${$("#c-notes").value.trim()}`);
    return out.join("\n");
  }
  function validCart() {
    let ok = true;
    ["#c-name", "#c-phone", "#c-gov"].forEach(s => { const bad = !$(s).value.trim(); $(s).closest(".field").classList.toggle("invalid", bad); if (bad) ok = false; });
    if (!ok) toast(u().fill);
    return ok;
  }
  const openCart = () => { $("#cart").classList.add("open"); $("#cart").setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; };
  const closeCart = () => { $("#cart").classList.remove("open"); $("#cart").setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };

  /* ---------- misc renders ---------- */
  function renderFaq() {
    $("#faq-list").innerHTML = u().faq.map(([q, a], i) => `<details ${i ? "" : "open"}><summary>${q}<i></i></summary><div class="faq-a">${a}</div></details>`).join("");
  }
  function renderPromo() {
    const t = C.promo && tx(C.promo);
    $("#promo").hidden = !t;
    if (t) $("#promo-track").innerHTML = Array(6).fill(`<span>${esc(t)}</span>`).join("");
  }
  function renderGov() {
    $("#c-gov").innerHTML = `<option value="">${u().gov}</option>` + C.governorates.map(g => `<option>${g}</option>`).join("");
  }
  function renderGallery() {
    const imgs = ["making-flowers", "unboxing", "crochet-in-progress", "bedside-lamp", "wrapping-a-gift", "material-details", "receiving-a-gift", "desk-flowers", "finishing-stems", "craft-materials"];
    const html = imgs.map(n => `<img src="assets/img/life/${n}-960.webp" alt="" loading="lazy" width="960" height="1200">`).join("");
    $("#gallery-track").innerHTML = html + html;
  }
  function renderAll() {
    renderPromo(); renderHero(); renderCats(); renderShop(); renderOcc(); renderBuilder(); renderFaq(); renderGov(); renderCart();
    observeReveals();
  }

  /* ---------- reveal ---------- */
  let io;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach(e => e.classList.add("in")); return; }
    io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal:not(.in)").forEach(e => io.observe(e));
  }

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    // capture Arabic strings from the markup
    $$("[data-i18n]").forEach(el => AR[el.dataset.i18n] = el.innerHTML);
    $$("[data-i18n-ph]").forEach(el => AR["ph_" + el.dataset.i18nPh] = el.placeholder);
    $$("[data-i18n-aria]").forEach(el => AR["aria_" + el.dataset.i18nAria] = el.getAttribute("aria-label"));

    ["#wa-float", "#wa-cta", "#wa-foot"].forEach(s => $(s).href = waLink(""));
    ["#ig-cta", "#ig-foot", "#ig-link-1"].forEach(s => $(s).href = igLink);
    $("#year").textContent = new Date().getFullYear();
    renderGallery();

    $("#lang-btn").onclick = () => { state.lang = L() === "ar" ? "en" : "ar"; localStorage.setItem("lf-lang", state.lang); applyLang(); };
    $("#menu-btn").onclick = () => { const o = $("#drawer-nav").classList.toggle("open"); $("#menu-btn").setAttribute("aria-expanded", o); };
    $$("#drawer-nav a").forEach(a => a.addEventListener("click", () => { $("#drawer-nav").classList.remove("open"); $("#menu-btn").setAttribute("aria-expanded", false); }));
    $("#cart-btn").onclick = openCart;
    $$("[data-close-cart]").forEach(b => b.onclick = closeCart);
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeCart(); });
    $("#occ-prev").onclick = () => scrollRail(-1);
    $("#occ-next").onclick = () => scrollRail(1);
    $("#b-msg").addEventListener("input", updateMsg);
    $("#builder").addEventListener("submit", sendBuilder);

    // modal
    $("#modal [data-close]").onclick = closeModal;
    $("#modal").addEventListener("click", e => { if (e.target === $("#modal")) closeModal(); });
    $("#m-plus").onclick = () => $("#m-qty").textContent = ++state.qty;
    $("#m-minus").onclick = () => $("#m-qty").textContent = state.qty = Math.max(1, state.qty - 1);
    $("#m-add").onclick = () => { addToCart(state.modal.id, state.qty, $("#m-colors").value.trim(), $("#m-card").value.trim()); closeModal(); };
    $("#m-wa").onclick = () => {
      const p = state.modal, ar = L() === "ar";
      const t = [ar ? "أهلاً لافورا 🤍 عايز/ة أطلب:" : "Hi Laffora 🤍 I'd like to order:", `• ${pName(p)} × ${state.qty} — ${money(p.price * state.qty)}`,
        $("#m-colors").value.trim() ? `${u().colors}: ${$("#m-colors").value.trim()}` : "", $("#m-card").value.trim() ? `${u().card}: «${$("#m-card").value.trim()}»` : ""].filter(Boolean).join("\n");
      window.open(waLink(t), "_blank", "noopener");
    };

    // cart form
    $("#cart-form").addEventListener("submit", e => { e.preventDefault(); if (validCart()) window.open(waLink(orderText()), "_blank", "noopener"); });
    $("#copy-order").onclick = async () => {
      if (!validCart()) return;
      try { await navigator.clipboard.writeText(orderText()); toast(u().copied); window.open(igLink, "_blank", "noopener"); }
      catch { toast(u().copied); }
    };
    $$("#cart-form input, #cart-form select").forEach(i => i.addEventListener("input", () => i.closest(".field")?.classList.remove("invalid")));

    // header shadow
    const hdr = $("#header");
    addEventListener("scroll", () => hdr.classList.toggle("scrolled", scrollY > 10), { passive: true });

    applyLang();
    goSlide(0);
  });
})();
