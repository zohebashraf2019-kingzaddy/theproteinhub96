/* =========================================================
   THE PROTEIN HUB — APP
   ========================================================= */
(() => {
  const CFG = window.PH_CONFIG, MENU = window.PH_MENU, BLD = window.PH_BUILDER;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = n => "$" + (Number.isInteger(n) ? n : n.toFixed(2));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  const byId = Object.fromEntries(MENU.items.map(i => [i.id, i]));

  /* ---------- toast ---------- */
  let tT;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("on");
    clearTimeout(tT); tT = setTimeout(() => t.classList.remove("on"), 2200);
  }

  /* ---------- time (Pacific) ---------- */
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function laNow() {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Los_Angeles", weekday: "short", hour: "numeric", minute: "numeric", hour12: false,
      year: "numeric", month: "numeric", day: "numeric"
    }).formatToParts(new Date()).map(x => [x.type, x.value]));
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
    return { day, h: (+p.hour % 24) + (+p.minute) / 60, y: +p.year, m: +p.month, d: +p.day };
  }
  const fmtH = h => { const ap = h >= 12 ? "pm" : "am"; const hh = h % 12 || 12; return hh + ap; };
  const fmtWin = ([s, e]) => `${fmtH(s)}–${fmtH(e)}`;

  function upcomingWindows(n = 8) {
    const now = laNow(), out = [];
    for (let k = 0; k < 7 && out.length < n; k++) {
      const day = (now.day + k) % 7;
      for (const w of CFG.hours[day] || []) {
        if (k === 0 && w[1] <= now.h) continue;
        const label = k === 0 ? "Today" : k === 1 ? "Tomorrow" : DAYS[day];
        out.push({ k, day, w, open: k === 0 && w[0] <= now.h, label: `${label} ${fmtWin(w)}` });
        if (out.length >= n) break;
      }
    }
    return out;
  }

  function renderStatus() {
    const pill = $("#statusPill"), win = upcomingWindows(1)[0];
    if (!win) return;
    if (win.open) { pill.classList.add("open"); pill.querySelector("b").textContent = `Delivering now · until ${fmtH(win.w[1])}`; }
    else { pill.classList.remove("open"); pill.querySelector("b").textContent = `Next delivery: ${win.k === 0 ? "Today" : win.k === 1 ? "Tomorrow" : DAYS[win.day]} ${fmtH(win.w[0])}`; }

    const today = laNow().day, order = [1, 2, 3, 4, 5, 6, 0];
    $("#hoursList").innerHTML = order.map(d => {
      const w = CFG.hours[d] || [];
      return `<li class="${d === today ? "today" : ""}"><span>${DAYS[d]}</span><span>${w.length ? w.map(fmtWin).join(" & ") : "Closed"}</span></li>`;
    }).join("");

    const sel = $("#whenSelect");
    sel.innerHTML = `<option>As soon as possible</option>` + upcomingWindows(8).map(x => `<option>${x.label}</option>`).join("");

    const n = laNow(), xmas = Date.UTC(n.y, 11, 25), today0 = Date.UTC(n.y, n.m - 1, n.d), dd = Math.round((xmas - today0) / 864e5);
    $("#xmasCount").textContent = dd > 0 ? `🎅 ${dd} day${dd > 1 ? "s" : ""} until Christmas!` : dd === 0 ? "🎅 Merry Christmas!" : "";
  }

  /* ---------- cards ---------- */
  function tagHTML(t) {
    const cls = t === "New" ? "tag--new" : t === "Ask" ? "tag--ask" : t === "Seasonal" ? "tag--seasonal" : "";
    return `<span class="tag ${cls}">${esc(t)}</span>`;
  }
  function priceHTML(it) {
    if (it.options) {
      return `<select class="opt" data-opt-for="${it.id}" aria-label="Choose size">${it.options.map((o, i) =>
        `<option value="${i}">${esc(o.label)}${o.price != null ? " — " + money(o.price) : ""}</option>`).join("")}</select>`;
    }
    return `<span class="price">${it.price != null ? money(it.price) : '<small>Ask for price</small>'}</span>`;
  }
  function cardHTML(it, i) {
    return `<article class="card" style="animation-delay:${i * 40}ms">
      <div class="card__img"><img src="${it.img}" alt="${esc(it.name)}" loading="lazy"${it.pos ? ` style="object-position:${it.pos}"` : ""} />
        <div class="card__tags">${(it.tags || []).filter(t => t !== "Ask").map(tagHTML).join("")}</div></div>
      <div class="card__body">
        <h3>${esc(it.name)}</h3><p>${esc(it.desc)}</p>
        ${it.protein ? `<span class="protein">💪 ${esc(it.protein)}</span>` : ""}
        <div class="card__row">${priceHTML(it)}<button class="add" data-add="${it.id}">+ Add</button></div>
      </div></article>`;
  }

  function renderXmas() {
    $("#xmasGrid").innerHTML = MENU.items.filter(i => i.cat === "december").map(it => `
      <article class="xcard reveal"><span class="xcard__bow">🎀</span>
        <img src="${it.img}" alt="${esc(it.name)}" loading="lazy" />
        <div class="xcard__body"><h3>${esc(it.name)}</h3><p>${esc(it.desc)}</p>
          <div class="xcard__row"><span class="xcard__price">${money(it.price)}</span><button class="add" data-add="${it.id}">+ Add</button></div>
        </div></article>`).join("");
  }

  let activeCat = "all";
  function renderTabs() {
    const tabs = [{ id: "all", label: "All" }, ...MENU.categories];
    $("#menuTabs").innerHTML = tabs.map(c => `<button role="tab" data-cat="${c.id}" class="${c.id === activeCat ? "active" : ""}">${esc(c.label)}</button>`).join("");
  }
  function renderMenu() {
    const items = MENU.items.filter(i => activeCat === "all" ? i.cat !== "december" : i.cat === activeCat);
    $("#menuGrid").innerHTML = items.map(cardHTML).join("");
  }
  $("#menuTabs").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    activeCat = b.dataset.cat; renderTabs(); renderMenu();
  });

  /* ---------- cart ---------- */
  let cart = store.get("ph_cart", []);
  const saveCart = () => { store.set("ph_cart", cart); renderCart(); };

  function addItem(id, optIdx) {
    const it = byId[id]; if (!it) return;
    let name = it.name, price = it.price ?? null, detail = "";
    if (it.options) {
      const o = it.options[optIdx || 0]; detail = o.label; price = o.price ?? null;
    }
    const key = id + "|" + detail;
    const ex = cart.find(c => c.key === key);
    if (ex) ex.qty++; else cart.push({ key, name, detail, price, qty: 1, img: it.img });
    saveCart(); bump(); toast(`♥ ${name}${detail ? " (" + detail + ")" : ""} added`);
  }
  function bump() { const b = $("#cartOpen"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-add]"); if (!b) return;
    let opt = b.dataset.opt;
    if (opt == null) { const s = $(`select[data-opt-for="${b.dataset.add}"]`, b.closest(".card") || document); opt = s ? +s.value : 0; }
    addItem(b.dataset.add, +opt);
    const t = b.innerHTML; if (b.classList.contains("add")) { b.classList.add("done"); b.textContent = "✓ Added"; setTimeout(() => { b.innerHTML = t; b.classList.remove("done"); }, 1100); }
  });

  function cartTotals() {
    let total = 0, ask = false, count = 0;
    cart.forEach(c => { count += c.qty; if (c.price == null) ask = true; else total += c.price * c.qty; });
    return { total, ask, count };
  }

  function renderCart() {
    const { total, ask, count } = cartTotals();
    $("#cartCount").textContent = count; $("#fabCount").textContent = count;
    $("#fab").classList.toggle("show", count > 0);
    $("#drawer").classList.toggle("empty", !cart.length);
    $("#cartEmpty").style.display = cart.length ? "none" : "";
    $("#cartItems").innerHTML = cart.map((c, i) => `
      <div class="ci">
        ${c.img ? `<img src="${c.img}" alt="" />` : `<div class="ci__sw" style="background:${c.swatch || "var(--blush)"}">${c.emoji || "🥤"}</div>`}
        <div class="ci__main"><b>${esc(c.name)}</b>${c.detail ? `<small>${esc(c.detail)}</small>` : ""}
          <div class="ci__row"><div class="qty"><button data-q="${i}" data-d="-1">−</button><span>${c.qty}</span><button data-q="${i}" data-d="1">+</button></div>
          <span class="ci__price">${c.price != null ? money(c.price * c.qty) : "Ask"}</span></div>
          <button class="ci__rm" data-rm="${i}">Remove</button></div>
      </div>`).join("");
    $("#cartTotal").textContent = money(Math.round(total * 100) / 100) + (ask ? "+" : "");
    $("#totalNote").textContent = ask ? "+ some items are priced when we confirm your order" : "";
  }
  $("#cartItems").addEventListener("click", e => {
    const q = e.target.closest("[data-q]"), r = e.target.closest("[data-rm]");
    if (q) { const c = cart[+q.dataset.q]; c.qty += +q.dataset.d; if (c.qty < 1) cart.splice(+q.dataset.q, 1); saveCart(); }
    if (r) { cart.splice(+r.dataset.rm, 1); saveCart(); }
  });

  const openCart = () => { $("#drawer").classList.add("on"); $("#overlay").classList.add("on"); document.body.style.overflow = "hidden"; };
  const closeCart = () => { $("#drawer").classList.remove("on"); $("#overlay").classList.remove("on"); document.body.style.overflow = ""; };
  $("#cartOpen").onclick = openCart; $("#fab").onclick = openCart;
  $("#cartClose").onclick = closeCart; $("#overlay").onclick = closeCart;
  $$("[data-close]").forEach(a => a.addEventListener("click", closeCart));

  /* ---------- checkout ---------- */
  function validate(form) {
    let ok = true;
    $$("[required]", form).forEach(f => { const bad = !f.value.trim(); f.classList.toggle("err", bad); if (bad) ok = false; });
    return ok;
  }
  function orderText() {
    const f = Object.fromEntries(new FormData($("#checkout")));
    const { total, ask } = cartTotals();
    const lines = cart.map(c => `• ${c.qty}x ${c.name}${c.detail ? " (" + c.detail + ")" : ""} — ${c.price != null ? money(c.price * c.qty) : "ask"}`);
    return [
      "Hi The Protein Hub! 💖 New order from the website:", "",
      ...lines, "",
      `Subtotal: ${money(Math.round(total * 100) / 100)}${ask ? " + items to price" : ""}`, "",
      `Name: ${f.name}`, `Phone: ${f.phone}`, `Address: ${f.address}`,
      `When: ${f.when}`, `Payment: ${f.payment}`, f.notes ? `Notes: ${f.notes}` : ""
    ].filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n").trim();
  }
  async function pingEndpoint(payload) {
    if (!CFG.formEndpoint) return;
    try { await fetch(CFG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) }); } catch {}
  }
  async function copy(t) { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } }
  function showModal(title, text, order) {
    $("#modalTitle").textContent = title; $("#modalText").textContent = text; $("#modalOrder").textContent = order;
    $("#modal").classList.add("on");
  }
  function send(kind) {
    if (!cart.length) return;
    if (!validate($("#checkout"))) { toast("Please add your name, phone & address"); $("#checkout .err")?.focus(); return; }
    const msg = orderText();
    pingEndpoint({ _subject: "New website order — The Protein Hub", type: "order", order: msg });
    if (kind === "text") {
      location.href = `sms:${CFG.phoneE164}?&body=${encodeURIComponent(msg)}`;
      showModal("Almost done! 📱", "Your text app should open with the order filled in — just hit send. Not on your phone? Copy the order and text it to " + CFG.phoneDisplay + ".", msg);
    } else {
      copy(msg).then(ok => {
        window.open(CFG.instagramDM, "_blank", "noopener");
        showModal("Paste it in the DM 📩", ok ? "Your order is copied! Paste it into our Instagram chat and hit send." : "Copy the order below and paste it into our Instagram chat.", msg);
      });
    }
    store.set("ph_last_order", msg);
  }
  $("#sendText").onclick = () => send("text");
  $("#sendIG").onclick = () => send("ig");
  $("#modalCopy").onclick = async () => toast(await copy($("#modalOrder").textContent) ? "Order copied ✓" : "Select & copy the text");
  $("#modalClose").onclick = () => {
    $("#modal").classList.remove("on");
    if (confirm("Clear your cart now that your order is sent?")) { cart = []; saveCart(); closeCart(); }
  };

  /* ---------- builder ---------- */
  let bType = "shake", bQty = 1, bSel = {};
  function resetBuilder(type) {
    bType = type; bSel = {};
    BLD[type].steps.forEach(s => { bSel[s.key] = s.type === "one" ? (s.key === "flavor" ? 0 : (s.key === "sweet" || s.key === "ice" ? 1 : 0)) : []; });
    if (type === "shake") bSel.toppings = [0, 1];
    if (type === "tea") bSel.toppings = [0];
    if (type === "bowl") bSel.toppings = [0, 1, 2, 3, 4];
    renderBuilder();
  }
  function renderBuilder() {
    const cfg = BLD[bType];
    $$("#builderTypes button").forEach(b => b.classList.toggle("active", b.dataset.type === bType));
    $("#builderSteps").innerHTML = cfg.steps.map(s => `
      <div class="bstep"><h4>${esc(s.title)}</h4><div class="chips-sel">${s.choices.map((c, i) => {
        const on = s.type === "one" ? bSel[s.key] === i : bSel[s.key].includes(i);
        return `<button class="chip ${on ? "on" : ""}" data-k="${s.key}" data-i="${i}" data-t="${s.type}">${c.c ? `<i style="background:${c.c}"></i>` : ""}${esc(c.n)}</button>`;
      }).join("")}</div></div>`).join("");
    drawPreview(); updateBuilderPrice();
  }
  $("#builderSteps").addEventListener("click", e => {
    const c = e.target.closest(".chip"); if (!c) return;
    const k = c.dataset.k, i = +c.dataset.i;
    if (c.dataset.t === "one") bSel[k] = i;
    else bSel[k] = bSel[k].includes(i) ? bSel[k].filter(x => x !== i) : [...bSel[k], i];
    renderBuilder();
  });
  $("#builderTypes").addEventListener("click", e => { const b = e.target.closest("button"); if (b) resetBuilder(b.dataset.type); });
  $("#builderQty").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    bQty = Math.max(1, Math.min(20, bQty + +b.dataset.d)); $("#builderQty span").textContent = bQty; updateBuilderPrice();
  });
  $("#addShot").onchange = updateBuilderPrice;

  const stepOf = k => BLD[bType].steps.find(s => s.key === k);
  const pick = k => { const s = stepOf(k); return s ? (s.type === "one" ? s.choices[bSel[k]] : bSel[k].map(i => s.choices[i])) : null; };
  const has = (n) => (pick("toppings") || []).some(t => t.n === n);

  function unitPrice() { const base = BLD[bType].price; return base == null ? null : base + ($("#addShot").checked ? 5.5 : 0); }
  function updateBuilderPrice() {
    const u = unitPrice();
    $("#builderPrice").textContent = u == null ? ($("#addShot").checked ? "Ask + $5.50" : "Ask") : money(u * bQty);
  }
  function builderSummary() {
    const parts = [];
    BLD[bType].steps.forEach(s => {
      const v = pick(s.key);
      if (Array.isArray(v)) { if (v.length) parts.push(v.map(x => x.n).join(", ")); }
      else if (v && s.key !== "flavor") parts.push(v.n);
    });
    return parts;
  }

  function drawPreview() {
    const fl = pick("flavor"), col = fl.c || "#F6D9B5", drz = fl.d || "#3A2A22";
    $("#previewGlow").style.background = col;
    $("#previewSummary").textContent = `${fl.n} ${BLD[bType].label}${builderSummary().length ? " · " + builderSummary().join(" · ") : ""}`;
    const svg = $("#drinkSvg"), v = BLD[bType].vessel;
    const cupPath = "M58 108 L182 108 L166 286 Q165 292 158 292 L82 292 Q75 292 74 286 Z";
    const defs = `<defs>
      <clipPath id="cupClip"><path d="${cupPath}"/></clipPath>
      <linearGradient id="liq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".85"/><stop offset="1" stop-color="${shade(col, -18)}"/></linearGradient>
      <linearGradient id="gloss" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/></linearGradient>
    </defs>`;
    let s = defs;

    if (v === "bowl") {
      const tops = pick("toppings");
      s += `<ellipse cx="120" cy="272" rx="80" ry="10" fill="#000" opacity=".08"/>
        <path d="M26 150 Q30 262 120 266 Q210 262 214 150 Z" fill="#fff" stroke="#e9c8d6" stroke-width="3"/>
        <path d="M26 150 Q30 262 120 266 Q210 262 214 150 Z" fill="url(#gloss)"/>
        <ellipse cx="120" cy="150" rx="94" ry="26" fill="${col}"/>
        <ellipse cx="120" cy="150" rx="94" ry="26" fill="none" stroke="#e9c8d6" stroke-width="3"/>`;
      const zones = [[78, 142], [118, 136], [158, 144], [100, 158], [142, 160]];
      tops.forEach((t, i) => {
        const [x, y] = zones[i % zones.length];
        s += toppingCluster(t.n, t.c, x, y);
      });
      s += `<text x="120" y="222" text-anchor="middle" font-family="Dancing Script" font-weight="700" font-size="22" fill="#E8337A">♥ PH</text>`;
      svg.innerHTML = s; return;
    }

    const iced = !(v === "coffee" && pick("temp")?.n === "Hot");
    if (!iced) {
      // hot paper cup
      s += `<ellipse cx="120" cy="292" rx="60" ry="8" fill="#000" opacity=".08"/>
        <path d="M70 100 L170 100 L158 288 Q157 292 152 292 L88 292 Q83 292 82 288 Z" fill="#fff" stroke="#ead3dc" stroke-width="3"/>
        <path d="M76 170 L164 170 L160 228 L80 228 Z" fill="#E8337A"/>
        <text x="120" y="206" text-anchor="middle" font-family="Playfair Display" font-weight="900" font-size="15" fill="#fff">PROTEIN HUB</text>
        <rect x="62" y="86" width="116" height="18" rx="7" fill="#2b2326"/>
        <path d="M74 86 Q76 70 120 70 Q164 70 166 86 Z" fill="#3a3034"/>
        <g fill="none" stroke="#c9b3bc" stroke-width="4" stroke-linecap="round" opacity=".8">
          <path class="steam" d="M100 58 q-8 -12 0 -24 q8 -12 0 -24"/><path class="steam" d="M122 60 q-8 -12 0 -24 q8 -12 0 -24"/><path class="steam" d="M144 58 q-8 -12 0 -24 q8 -12 0 -24"/></g>
        <circle cx="120" cy="130" r="14" fill="${col}"/><path d="M120 137s-6-3.6-6-7.4a3.2 3.2 0 0 1 6-1.6 3.2 3.2 0 0 1 6 1.6c0 3.8-6 7.4-6 7.4z" fill="#fff"/>`;
      svg.innerHTML = s; return;
    }

    // iced cup body
    const level = v === "dome" ? 112 : 128;
    s += `<ellipse cx="120" cy="294" rx="56" ry="7" fill="#000" opacity=".08"/>
      <g clip-path="url(#cupClip)">
        <rect x="40" y="${level}" width="160" height="200" fill="url(#liq)"/>`;
    if (bType === "tea" && /Winter|Blue/.test(fl.n)) s += `<rect x="40" y="210" width="160" height="90" fill="#1b2d6b" opacity=".75"/>`;
    if (bType === "coffee") s += `<path d="M40 210 Q80 190 120 215 T200 205 L200 300 L40 300Z" fill="${shade(col, -35)}" opacity=".7"/><path d="M40 150 Q90 170 120 150 T200 160 L200 175 Q150 190 120 170 T40 168Z" fill="#fff" opacity=".35"/>`;
    // drizzles (shake / iced coffee)
    const drizzleCol = has("Chocolate drizzle") ? "#3b2318" : has("Caramel drizzle") ? "#C77B2E" : has("Strawberry drizzle") ? "#E2344D" : null;
    if (drizzleCol) s += `<path d="M64 130 Q90 175 72 210 M176 130 Q150 170 168 220 M110 115 Q125 160 105 205 Q100 240 118 270" stroke="${drizzleCol}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>`;
    if (has("Cookie crumbles")) s += dots(14, 70, 170, 130, 280, "#2b1d18", 3);
    // ice
    if (v !== "dome") {
      const iceN = { "Light ice": 3, "Regular ice": 5, "Extra ice": 8 }[pick("ice")?.n] ?? 5;
      const pos = [[85, 140], [130, 135], [105, 165], [150, 170], [78, 190], [125, 195], [95, 225], [145, 230]];
      for (let i = 0; i < iceN; i++) { const [x, y] = pos[i]; s += `<rect x="${x}" y="${y}" width="26" height="24" rx="6" fill="#fff" opacity=".38" transform="rotate(${(i * 23) % 40 - 20} ${x + 13} ${y + 12})"/>`; }
    }
    if (has("Fresh fruit")) s += dots(6, 80, 160, 150, 270, "#E8384F", 6);
    s += `</g>
      <path d="${cupPath}" fill="url(#gloss)"/>
      <path d="${cupPath}" fill="none" stroke="#d9b8c6" stroke-width="3"/>
      <circle cx="120" cy="232" r="22" fill="#fff" opacity=".92"/><circle cx="120" cy="232" r="22" fill="none" stroke="#E8337A" stroke-width="2"/>
      <path d="M120 242s-8-5-8-10a4.3 4.3 0 0 1 8-2.2 4.3 4.3 0 0 1 8 2.2c0 5-8 10-8 10z" fill="#E8337A"/>`;
    if (has("Chili rim")) s += dots(22, 60, 180, 104, 116, "#C8261E", 3.2);
    // straw
    s += `<path d="M138 20 L126 200" stroke="${bType === "tea" ? "#7ed957" : "#F06AA0"}" stroke-width="10" stroke-linecap="round"/>`;
    // dome / whipped
    const whip = has("Whipped cream");
    if (v === "dome" || whip) {
      if (whip) s += `<path d="M62 108 Q58 88 76 84 Q74 64 96 66 Q100 44 120 50 Q140 44 144 66 Q166 64 164 84 Q182 88 178 108 Z" fill="#fffdf8" stroke="#eee3d6" stroke-width="2"/>`;
      if (whip && drizzleCol) s += `<path d="M74 92 Q96 78 110 90 T150 80 T170 98 M88 72 Q110 62 130 70 T154 72" stroke="${drizzleCol}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      if (whip && has("Cookie crumbles")) s += dots(10, 76, 166, 60, 100, "#2b1d18", 4);
      if (v === "dome") s += `<path d="M54 108 Q56 34 120 32 Q184 34 186 108 Z" fill="#fff" opacity=".22" stroke="#d9b8c6" stroke-width="2.5"/><rect x="50" y="103" width="140" height="9" rx="4" fill="#ecd7df"/>`;
      if (has("Fresh strawberries")) s += `<path d="M104 62 q-12 -16 4 -22 q12 -4 14 10 q2 16 -18 12z" fill="#E8384F"/><path d="M132 74 q-10 -14 4 -19 q10 -3 12 9 q1 13 -16 10z" fill="#E8384F"/>`;
    } else {
      s += `<rect x="52" y="102" width="136" height="9" rx="4" fill="#ecd7df" opacity=".9"/>`;
    }
    if (has("Lime wheel")) s += `<circle cx="70" cy="104" r="20" fill="#c6e46b" stroke="#6aa531" stroke-width="4"/><g stroke="#fff" stroke-width="2">${[0, 45, 90, 135].map(a => `<line x1="70" y1="104" x2="${70 + 15 * Math.cos(a * Math.PI / 180)}" y2="${104 + 15 * Math.sin(a * Math.PI / 180)}"/><line x1="70" y1="104" x2="${70 - 15 * Math.cos(a * Math.PI / 180)}" y2="${104 - 15 * Math.sin(a * Math.PI / 180)}"/>`).join("")}</g>`;
    svg.innerHTML = s;
  }
  function dots(n, x1, x2, y1, y2, c, r) {
    let o = "", seed = n * 7 + x1;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < n; i++) o += `<circle cx="${(x1 + rnd() * (x2 - x1)).toFixed(1)}" cy="${(y1 + rnd() * (y2 - y1)).toFixed(1)}" r="${(r * (.6 + rnd() * .6)).toFixed(1)}" fill="${c}"/>`;
    return o;
  }
  function toppingCluster(name, c, x, y) {
    if (name === "Granola") return dots(16, x - 18, x + 18, y - 9, y + 9, c, 4.5);
    if (name === "Banana") return [0, 1, 2].map(i => `<circle cx="${x - 14 + i * 14}" cy="${y + (i % 2) * 4}" r="8" fill="${c}" stroke="#e2c77a" stroke-width="2"/>`).join("");
    if (name === "Strawberries") return [0, 1].map(i => `<path d="M${x - 14 + i * 18} ${y - 6} q10 -6 14 4 q-2 12 -12 12 q-8 -6 -2 -16z" fill="${c}" stroke="#fff" stroke-opacity=".5"/>`).join("");
    return dots(7, x - 16, x + 16, y - 8, y + 8, c, 6);
  }
  function shade(hex, p) {
    const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v + 255 * p / 100)));
    return "#" + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, "0")).join("");
  }

  $("#builderAdd").onclick = () => {
    const cfg = BLD[bType], fl = pick("flavor"), nm = $("#creationName").value.trim();
    const detailParts = [fl.n, ...builderSummary()];
    const notes = $("#builderNotes").value.trim();
    if ($("#addShot").checked) detailParts.push("+ Immunity Shot");
    if (notes) detailParts.push(`Note: ${notes}`);
    const name = nm ? `“${nm}” — Custom ${cfg.label}` : `Custom ${cfg.label}`;
    const emoji = { shake: "🥤", tea: "⚡", coffee: "☕", bowl: "🍓" }[bType];
    cart.push({ key: "custom|" + Date.now(), name, detail: detailParts.join(" · "), price: unitPrice(), qty: bQty, swatch: fl.c, emoji });
    saveCart(); bump(); toast(`✨ ${name} added!`);
    $("#creationName").value = ""; $("#builderNotes").value = "";
  };

  /* ---------- reels ---------- */
  const reelObs = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target.querySelector("video");
    if (e.isIntersecting) { v.preload = "auto"; v.play().then(() => e.target.classList.add("playing")).catch(() => {}); }
    else { v.pause(); e.target.classList.remove("playing"); }
  }), { threshold: .45 });
  $$(".reel").forEach(r => {
    reelObs.observe(r);
    r.addEventListener("click", () => {
      const v = r.querySelector("video");
      $$(".reel video").forEach(o => { if (o !== v) { o.muted = true; o.closest(".reel").classList.remove("sound"); } });
      if (v.paused) { v.play(); r.classList.add("playing"); }
      v.muted = !v.muted; r.classList.toggle("sound", !v.muted);
    });
  });

  /* ---------- gallery lightbox ---------- */
  $("#gallery").addEventListener("click", e => {
    if (e.target.tagName !== "IMG") return;
    const lb = $("#lightbox"); lb.querySelector("img").src = e.target.src; lb.classList.add("on");
  });
  $("#lightbox").onclick = () => $("#lightbox").classList.remove("on");

  /* ---------- contact ---------- */
  $("#contactForm").addEventListener("submit", async e => {
    e.preventDefault();
    const form = e.target, msg = $("#contactMsg");
    if (!validate(form)) { msg.className = "form__msg bad"; msg.textContent = "Please fill in your name, phone & message."; return; }
    const d = Object.fromEntries(new FormData(form));
    const text = `Hi The Protein Hub! 💖 (${d.topic})\n\n${d.message}\n\n— ${d.name}, ${d.phone}${d.email ? ", " + d.email : ""}`;
    if (CFG.formEndpoint) {
      try {
        const r = await fetch(CFG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ _subject: "Website message — The Protein Hub", ...d }) });
        if (!r.ok) throw 0;
        msg.className = "form__msg ok"; msg.textContent = "Message sent! We'll get back to you soon 💕"; form.reset(); return;
      } catch { /* fall through to text */ }
    }
    location.href = `sms:${CFG.phoneE164}?&body=${encodeURIComponent(text)}`;
    msg.className = "form__msg ok"; msg.textContent = `Opening your messages app… or text us at ${CFG.phoneDisplay} 💕`;
  });

  /* ---------- nav ---------- */
  $("#burger").onclick = () => { $("#burger").classList.toggle("on"); $("#navLinks").classList.toggle("on"); };
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => { $("#burger").classList.remove("on"); $("#navLinks").classList.remove("on"); }));
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeCart(); $("#lightbox").classList.remove("on"); $("#modal").classList.remove("on"); } });

  /* ---------- reveal ---------- */
  const revObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); revObs.unobserve(e.target); } }), { threshold: .12 });
  const watchReveal = () => $$(".reveal:not(.in)").forEach(el => revObs.observe(el));

  /* ---------- init ---------- */
  $("#year").textContent = new Date().getFullYear();
  renderXmas(); renderTabs(); renderMenu(); renderCart(); renderStatus(); resetBuilder("shake"); watchReveal();
  setInterval(renderStatus, 60000);
})();
