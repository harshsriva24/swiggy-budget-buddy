/* ============================================================
   Swiggy + Budget Buddy – clickable prototype
   ============================================================ */

// ---------- icons ----------
const sv = (d, w = 20, extra = '') => `<svg class="ico" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
const I = {
  back: w => sv('<path d="M15 18l-6-6 6-6"/>', w || 24),
  right: w => sv('<path d="M9 18l6-6-6-6"/>', w || 18),
  down: w => sv('<path d="M6 9l6 6 6-6"/>', w || 16),
  search: w => sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', w || 20),
  mic: w => sv('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', w || 20),
  pin: w => sv('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>', w || 20),
  home: w => sv('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>', w || 24),
  wallet: w => sv('<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/><path d="M7 6V4.5A1.5 1.5 0 0 1 8.5 3h9A1.5 1.5 0 0 1 19 4.5V6"/>', w || 24),
  reorder: w => sv('<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 8v4l3 2"/>', w || 24),
  user: w => sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', w || 24),
  heart: w => sv('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', w || 22, 'stroke="#fff"'),
  filter: w => sv('<path d="M4 6h16M7 12h10M10 18h4"/>', w || 16),
  send: w => sv('<path d="M5 12h14M13 6l6 6-6 6"/>', w || 20),
  close: w => sv('<path d="M6 6l12 12M18 6L6 18"/>', w || 22),
  share: w => sv('<path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13"/>', w || 22),
  tag: w => sv('<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>', w || 20),
  clock: w => sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', w || 18),
  bolt: w => sv('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', w || 18),
  chart: w => sv('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', w || 20),
  swap: w => sv('<path d="M7 7h11l-3-3M17 17H6l3 3"/>', w || 20),
  moon: w => sv('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>', w || 20),
  users: w => sv('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2a5 5 0 0 1 5.5 5"/>', w || 20),
  check: w => sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', w || 20),
  gift: w => sv('<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8S10.5 3 8 3.5 7.5 8 12 8zm0 0s1.5-5 4-4.5S16.5 8 12 8z"/>', w || 20),
  shield: w => sv('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', w || 20),
  phone: w => sv('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>', w || 18),
  settings: w => sv('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>', w || 20),
  bag: w => sv('<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>', w || 20),
  plus: w => sv('<path d="M12 5v14M5 12h14"/>', w || 18),
};
const STAR = '<span class="star"><svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.3 6.1 20.5l1.4-6.6-5-4.5 6.6-.7z"/></svg></span>';
const rupee = n => '₹' + Math.round(n).toLocaleString('en-IN');

// ---------- state ----------
const S = {
  budget: { setup: false, monthly: 3000, payday: '1st', mess: 'skip', meals: ['Dinner', 'Late night'], consent: true, nudges: true },
  orders: PAST_ORDERS.map(o => ({ ...o })),
  cart: { rest: null, items: {} },
  vegOnly: false,
  chips: {},
  sort: 'Relevance',
  bizTab: 'food',
  homeSeg: 0,
  chat: [],
  stack: [],
  tab: 'home',
  lastOrder: null,
  menuF: {},
  im: {},
  nudged: false,
  loc: null,
};

// ---------- budget maths ----------
const DAYS_LEFT = MONTH_DAYS - TODAY + 1;
function spentBeforeToday() { return S.orders.filter(o => o.day < TODAY).reduce((s, o) => s + o.amt, 0); }
function spentToday() { return S.orders.filter(o => o.day === TODAY).reduce((s, o) => s + o.amt, 0); }
function spentMonth() { return spentBeforeToday() + spentToday(); }
function monthLeft() { return S.budget.monthly - spentMonth(); }
function dailyAllowance() { return Math.max(0, Math.floor((S.budget.monthly - spentBeforeToday()) / DAYS_LEFT)); }
function todayLeft() { return dailyAllowance() - spentToday(); }
function tomorrowAllowance(extra = 0) { return Math.max(0, Math.floor((monthLeft() - extra) / Math.max(1, DAYS_LEFT - 1))); }
function budgetState(left) { if (left < 0) return 'red'; if (left < dailyAllowance() * 0.25) return 'amber'; return 'green'; }
function weekSpend() {
  const w = [0, 0, 0, 0, 0];
  S.orders.forEach(o => { w[Math.min(4, Math.floor((o.day - 1) / 7))] += o.amt; });
  return w;
}

// ---------- pricing ----------
const COUPON = { code: 'CAMPUS20', title: '20% OFF upto ₹40', sub: 'Student Rewards · on orders above ₹99' };
// Fees on every food order. Change these numbers to try other fee levels.
const DELIVERY_FEE = 25;     // charged on every order
const CONVENIENCE_FEE = 15;  // charged on every order
const PLATFORM_FEE = 10;
function bill(lines, km = 0) {
  const itemTotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const discount = itemTotal >= 99 ? Math.min(40, Math.round(itemTotal * 0.2)) : 0;
  const delivery = DELIVERY_FEE, convenience = CONVENIENCE_FEE, platform = PLATFORM_FEE;
  const gst = Math.round((itemTotal - discount) * 0.05);
  // Swiggy adds a distance charge for far outlets. Nothing under 4 km, then ₹8 per extra km.
  const distance = km > 4 ? Math.round((km - 4) * 8) : 0;
  const toPay = itemTotal - discount + delivery + convenience + distance + platform + gst;
  return { itemTotal, discount, delivery, convenience, distance, platform, gst, toPay, saved: discount };
}
// What one dish costs with every fee but no coupon (shown struck through next to the coupon price).
const fullQuote = dish => { const b = bill([{ price: dish.price, qty: 1 }], dish.rest && dish.rest.km); return b.toPay + b.discount + Math.round(b.discount * 0.05); };
const quote = dish => bill([{ price: dish.price, qty: 1 }], dish.rest && dish.rest.km).toPay;

// ---------- catalogue helpers ----------
const RESTAURANTS = [], ALL_DISHES = [];
// Swiggy publishes no single food-delivery limit. Reports put it around 7 km (up to 10 km
// for some users), and 10-minute Bolt orders within 2 km. We use 7 km and 1.3x for roads.
const FOOD_RADIUS_KM = 7, ROAD_FACTOR = 1.3;
const LOCATIONS = [
  { name:'IMT Ghaziabad', label:'Hostel Block C', addr:'Room 214, Boys Hostel, IMT Ghaziabad, Raj Nagar', at:PLACES['IMT Ghaziabad'] },
  { name:'Kavi Nagar', label:'Kavi Nagar', addr:'Kavi Nagar, Ghaziabad', at:PLACES['Kavi Nagar'] },
  { name:'Raj Nagar Extension', label:'Raj Nagar Extension', addr:'Raj Nagar Extension, Ghaziabad', at:PLACES['Raj Nagar Extension'] },
  { name:'Adhyatmik Nagar', label:'Adhyatmik Nagar', addr:'Adhyatmik Nagar, Ghaziabad', at:PLACES['Adhyatmik Nagar'] },
  { name:'Vasundhara', label:'Vasundhara', addr:'Vasundhara, Ghaziabad', at:PLACES['Vasundhara'] }
];
const locLabel = () => S.loc.label;
function haversineKm(a, b) {
  const R = 6371, rad = x => x * Math.PI / 180, dLat = rad(b[0] - a[0]), dLon = rad(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
// Every outlet sits near its area centre; a small fixed offset keeps outlets in one area from being identical.
function outletPoint(r) {
  if (!r.at) { const base = PLACES[r.area] || PLACES['IMT Ghaziabad'], h = hashStr(r.id); r.at = [base[0] + ((h % 9) - 4) * 0.0009, base[1] + (((h >> 3) % 9) - 4) * 0.0009]; }
  return r.at;
}
function roadKm(loc, r) { return +(haversineKm(loc.at, outletPoint(r)) * ROAD_FACTOR).toFixed(1); }
function countDelivering(loc) { return CATALOG.filter(r => roadKm(loc, r) <= FOOD_RADIUS_KM).length; }
function applyLocation(loc) {
  S.loc = loc;
  CATALOG.forEach(r => {
    r.km = roadKm(loc, r);
    // time = kitchen prep + about 3.5 min per km + 5 min to hand over
    const total = (r.prep || 20) + r.km * 3.5 + 5, lo = Math.round(total / 5) * 5;
    r.mins = Math.round(total); r.eta = `${lo}-${lo + 5} mins`;
  });
  RESTAURANTS.length = 0;
  CATALOG.filter(r => r.km <= FOOD_RADIUS_KM).sort((a, b) => a.km - b.km).forEach(r => RESTAURANTS.push(r));
  ALL_DISHES.length = 0;
  RESTAURANTS.forEach(r => r.menu.forEach(c => c.items.forEach(d => ALL_DISHES.push({ ...d, rest: r }))));
  S.cart = { rest: null, items: {} }; S.chat = [];
}
function locSheet() {
  openSheet(`<h3>Select delivery address</h3><div class="muted small" style="margin-bottom:6px">Restaurants within ${FOOD_RADIUS_KM} km by road deliver to you</div>
    ${LOCATIONS.map((l, i) => `<button class="acc-row" style="width:100%;text-align:left;padding:14px 0" onclick="setLoc(${i})">
      <span class="ai">${I.pin(18)}</span><div style="flex:1"><div class="at">${l.name}${S.loc === l ? ' · selected' : ''}</div><div class="as">${l.addr}</div></div>
      <span class="small bold" style="color:var(--orange);white-space:nowrap">${countDelivering(l)} places</span></button>`).join('')}`);
}
function setLoc(i) { applyLocation(LOCATIONS[i]); closeSheet(); S.nudged = true; tab('home'); toast(`Showing ${RESTAURANTS.length} restaurants near ${LOCATIONS[i].name}`); }
const dishById = id => ALL_DISHES.find(d => d.id === id);
const restById = id => RESTAURANTS.find(r => r.id === id);
const SWAPS = { d2: 'd1', d3: 'd1', d4: 'd5', d9: 'd10', d16: 'd13', d11: 'd12', d17: 'd19', d21: 'd18', d31: 'd30', d36: 'd35', d37: 'd34', d43: 'd42', d48: 'd49', d54: 'd53', d60: 'd59', d64: 'd65', d55: 'd53' };
Object.assign(SWAPS, GEN_SWAPS);
function minDishPrice(r) { return Math.min(...r.menu.flatMap(c => c.items.map(i => i.price))); }

// ---------- cart ----------
function cartLines() {
  return Object.entries(S.cart.items).filter(([, q]) => q > 0).map(([id, qty]) => { const d = dishById(id); return { ...d, qty }; });
}
function cartCount() { return Object.values(S.cart.items).reduce((s, q) => s + q, 0); }
function addToCart(id, silent) {
  const d = dishById(id);
  if (S.cart.rest && S.cart.rest !== d.rest.id && cartCount() > 0) {
    S.cart = { rest: d.rest.id, items: {} };
    toast(`Cart updated with items from ${d.rest.name}`);
  }
  S.cart.rest = d.rest.id;
  S.cart.items[id] = (S.cart.items[id] || 0) + 1;
  if (!silent) toast(`${d.name} added`);
}
function changeQty(id, delta) {
  S.cart.items[id] = Math.max(0, (S.cart.items[id] || 0) + delta);
  if (cartCount() === 0) S.cart = { rest: null, items: {} };
}

// ---------- ui helpers ----------
const app = document.getElementById('app');
const device = document.getElementById('device');
const statusbar = document.getElementById('statusbar');
let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.innerHTML = msg;
  t.classList.add('show'); placeToast();
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}
function placeToast() {
  const t = document.getElementById('toast');
  const bars = [...app.querySelectorAll('.cart-bar,.pay-bar,.bnav,.chat-input,.cta-wrap')];
  const hostBottom = app.getBoundingClientRect().bottom;
  const top = bars.length ? Math.min(...bars.map(b => b.getBoundingClientRect().top)) : hostBottom;
  const sh = document.getElementById('sheet');
  t.style.bottom = (sh.classList.contains('show') ? sh.offsetHeight + 12 : Math.max(24, hostBottom - top + 12)) + 'px';
}
function openSheet(html) {
  const s = document.getElementById('sheet'), b = document.getElementById('sheetBackdrop');
  s.innerHTML = html; s.classList.add('show'); b.classList.add('show'); placeToast();
  b.onclick = closeSheet;
}
function closeSheet() {
  document.getElementById('sheet').classList.remove('show');
  document.getElementById('sheetBackdrop').classList.remove('show');
  placeToast();
}
function setTop(color, light) {
  device.style.background = color;
  statusbar.classList.toggle('light', !!light);
}
function ring(pct, size, stroke, color, track, inner) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, pct));
  return `<svg class="ring" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${track}" stroke-width="${stroke}"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round"
      stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}" transform="rotate(-90 ${size / 2} ${size / 2})" style="transition:stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)"/>
    ${inner || ''}</svg>`;
}
const colorFor = st => st === 'red' ? 'var(--red)' : st === 'amber' ? 'var(--amber)' : 'var(--green)';
function budgetTag(price) {
  if (!S.budget.setup) return '';
  const left = todayLeft();
  if (price <= left) return `<span class="budget-tag">${I.check(12)} Fits today's budget</span>`;
  return `<span class="budget-tag over">${rupee(price - left)} over today</span>`;
}

// ---------- router ----------
const SCREENS = {};
function render(dir) {
  const top = S.stack[S.stack.length - 1] || { name: S.tab };
  const fn = SCREENS[top.name];
  const el = document.createElement('div');
  el.className = 'screen' + (dir === 'back' ? ' back' : dir === 'fade' ? ' fade' : '');
  setTop('#fff', false);
  el.innerHTML = fn.html(top.params || {});
  app.innerHTML = '';
  app.appendChild(el);
  fn.mount && fn.mount(el, top.params || {});
  placeToast();
}
function go(name, params) { if (name === 'rest') S.menuF = {}; S.stack.push({ name, params }); render(); }
function back() { S.stack.pop(); render('back'); }
function tab(name) { S.tab = name; S.stack = []; render('fade'); }
function rerender() { const sc = app.querySelector('.scroll'); const y = sc ? sc.scrollTop : 0; render('none'); const sc2 = app.querySelector('.scroll'); if (sc2) sc2.scrollTop = y; app.querySelector('.screen').style.animation = 'none'; }

function bottomNav() {
  const b = (k, ico, label, dot) => `<button class="${S.tab === k ? 'on' : ''}" onclick="tab('${k}')"><span class="${dot ? 'nb-dot' : ''}">${ico}</span>${label}</button>`;
  return `<nav class="bnav">
    ${b('home', I.home(), 'Swiggy')}
    ${b('budget', I.wallet(), 'Budget', !S.budget.setup)}
    ${b('reorder', I.reorder(), 'Reorder')}
    ${b('account', I.user(), 'Account')}
  </nav>`;
}
function cartBar() {
  const n = cartCount(); if (!n) return '';
  const r = restById(S.cart.rest), b = bill(cartLines(), r && r.km);
  return `<div class="cart-bar" onclick="go('cart')">
    <div><div>${n} item${n > 1 ? 's' : ''} added</div><div class="cb-sub">${r.name}</div></div>
    <div class="row gap6">View Cart ${I.right(18)}</div></div>`;
}

/* ============================================================
   HOME
   ============================================================ */
SCREENS.home = {
  html() {
    const tabs = [['food', 'Food', 'burger'], ['instamart', 'Instamart', 'chips'], ['dineout', 'Dineout', 'thali'], ['scenes', 'Scenes', 'coffee']];
    return `
    <div class="scroll" id="homeScroll">
      <div class="home-head">
        <div class="loc">
          <div>
            <div class="loc-name" onclick="locSheet()" style="cursor:pointer">${I.pin(20)} ${locLabel()} ${I.down(16)}</div>
            <div class="loc-addr">${S.loc.addr}</div>
          </div>
          <div class="head-actions">
            ${S.budget.setup ? `<button class="wallet-chip" onclick="tab('budget')">${ring(Math.max(0, todayLeft()) / Math.max(1, dailyAllowance()), 22, 3, '#fff', 'rgba(255,255,255,.35)')} ${rupee(Math.max(0, todayLeft()))}</button>` : ''}
            <button class="avatar" onclick="tab('account')">R</button>
          </div>
        </div>
        <div class="biz-tabs">
          ${tabs.map(([k, l, img]) => `<button class="biz-tab ${S.bizTab === k ? 'active' : ''}" onclick="S.bizTab='${k}';rerender()">
              <img src="${IMG(img)}" alt="">${k === 'instamart' ? '<span class="eta">9 mins</span>' : ''}${l}</button>`).join('')}
        </div>
      </div>
      <div class="home-body">
        ${S.bizTab === 'food' ? foodHome() : S.bizTab === 'instamart' ? instamartHome() : S.bizTab === 'dineout' ? dineoutHome() : scenesHome()}
      </div>
    </div>
    ${S.bizTab === 'instamart' ? imBar() : cartBar()}
    ${bottomNav()}`;
  },
  mount() { setTop('#FF5200', true); rotatePlaceholder(); maybeNudge(); }
};

function maybeNudge() {
  if (!S.budget.setup || S.nudged || !S.budget.nudges) return;
  S.nudged = true;
  setTimeout(() => {
    if (!document.getElementById('homeScroll')) { S.nudged = false; return; }
    const left = Math.max(0, todayLeft());
    const n = ALL_DISHES.filter(d => quote(d) <= left).length;
    const ask = `Dinner under ₹${left}`;
    const el = document.createElement('div');
    el.className = 'notif';
    el.innerHTML = `<div class="nf-app"><span class="nf-ico">S</span>SWIGGY<span class="nf-time">now</span></div>
      <div class="nf-t">Dinner time 🍛 ${rupee(left)} left for today</div>
      <div class="nf-b">${n} meals near ${locLabel()} fit your budget. Coupons already applied.</div>`;
    el.onclick = () => { el.remove(); go('chat', { q: ask }); };
    device.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 400); }, 6500);
  }, 2200);
}

let phTimer;
function rotatePlaceholder() {
  const words = ['biryani', 'momos', 'thali', 'dosa', 'rolls', 'pizza'];
  let i = 0; clearInterval(phTimer);
  phTimer = setInterval(() => { const el = document.getElementById('ph'); if (!el) return clearInterval(phTimer); i = (i + 1) % words.length; el.textContent = `Search for '${words[i]}'`; }, 2200);
}

function searchRow() {
  return `<div class="search-row">
    <button class="search" onclick="go('search')">${I.search(20)}<span id="ph">Search for 'biryani'</span><span class="sep"></span><span style="color:var(--orange)">${I.mic(20)}</span></button>
    <button class="veg-toggle" onclick="S.vegOnly=!S.vegOnly;toast(S.vegOnly?'Showing veg only':'Veg filter off');rerender()">VEG<span class="switch ${S.vegOnly ? 'on' : ''}"></span></button>
  </div>`;
}

function budgetStrip() {
  if (!S.budget.setup) {
    return `<div class="bb-new" onclick="go('bbIntro')">
      <div><div class="t1">Budget Buddy</div><div class="t2">Eat well all month on your pocket money</div></div>
      <span class="bb-cta">Set budget</span></div>`;
  }
  const left = todayLeft(), st = budgetState(left), allow = dailyAllowance();
  return `<div class="bb-strip" onclick="tab('budget')">
    ${ring(Math.max(0, left) / Math.max(1, allow), 54, 6, colorFor(st), '#FFE0CC', `<text x="27" y="31" text-anchor="middle" font-size="12" font-weight="800" fill="#02060C">${Math.max(0, Math.round(left / Math.max(1, allow) * 100))}%</text>`)}
    <div><div class="t1">Budget Buddy</div>
      <div class="t2">${left >= 0 ? rupee(left) + ' left for today' : rupee(-left) + ' over today'}</div>
      <div class="t3">${rupee(monthLeft())} for ${DAYS_LEFT} days · ${MONTH_NAME}</div></div>
    <span class="go">${I.right(18)}</span></div>`;
}

function foodHome() {
  const chips = [['f', 'Filter', true], ['sort', 'Sort By', true], ['budget', 'Under ₹150'], ['fast', 'Fast Delivery'], ['r4', 'Ratings 4.0+'], ['veg', 'Pure Veg'], ['offers', 'Offers']];
  // Default order: better rated first, nearer outlets get a small boost.
  const relevance = r => r.rating - r.km * 0.08;
  let list = RESTAURANTS.slice().sort((a, b) => relevance(b) - relevance(a));
  if (S.chips.budget) list = list.filter(r => minDishPrice(r) <= 150);
  if (S.chips.fast) list = list.filter(r => r.mins <= 25);
  if (S.chips.r4) list = list.filter(r => r.rating >= 4.0);
  if (S.chips.veg || S.vegOnly) list = list.filter(r => r.menu.some(c => c.items.every(i => i.veg)));
  if (S.sort === 'Rating') list.sort((a, b) => b.rating - a.rating);
  if (S.sort === 'Delivery Time') list.sort((a, b) => parseInt(a.eta) - parseInt(b.eta));
  if (S.sort === 'Cost: Low to High') list.sort((a, b) => a.cft - b.cft);
  if (S.homeSeg === 1) list.sort((a, b) => parseInt(a.eta) - parseInt(b.eta));
  return `
    ${searchRow()}
    ${budgetStrip()}
    <button onclick="locSheet()" style="display:flex;align-items:center;gap:6px;margin:12px 16px 4px;font-size:12.5px;font-weight:600;color:var(--muted,#686b78);text-align:left">${I.pin(14)}<span>${RESTAURANTS.length} restaurants within ${FOOD_RADIUS_KM} km of ${S.loc.name}</span></button>
    <div class="banner" onclick="go('chat',{q:'Dinner under ₹${budgetCap()}'})">
      <div class="b-left"><div class="b-k">STUDENT REWARDS</div><div class="b-h">Meals under<br><em>₹${budgetCap()}</em> near you</div><span class="b-cta">ORDER NOW</span></div>
      <img src="${IMG('thali')}" alt="">
    </div>
    <div class="seg"><button class="${S.homeSeg === 0 ? 'on' : ''}" onclick="S.homeSeg=0;rerender()">MIN Rs. 100 OFF</button><button class="${S.homeSeg === 1 ? 'on' : ''}" onclick="S.homeSeg=1;rerender()">FAST DELIVERY</button></div>
    <div class="section-title">What's on your mind?</div>
    <div class="wom">${WOM.map(([n, img]) => `<button class="wom-item" onclick="go('search',{q:'${n}'})"><img src="${IMG(img)}" alt="">${n}</button>`).join('')}</div>
    <div class="section-title">Top restaurant chains near you</div>
    <div class="hscroll" style="margin-bottom:8px">${RESTAURANTS.slice().sort((a, b) => relevance(b) - relevance(a)).slice(0, 6).map(r => `
      <button style="flex:none;width:150px;text-align:left" onclick="go('rest',{id:'${r.id}'})">
        <div class="rimg" style="width:150px;height:110px"><img src="${IMG(r.img)}" alt=""><div class="offer">${r.offer} <small>${r.offerSub}</small></div></div>
        <div class="rname" style="font-size:15px;margin-top:8px">${r.name}</div>
        <div class="rmeta" style="font-size:13px">${STAR}${r.rating} <span class="dot"></span> ${r.eta}</div>
      </button>`).join('')}</div>
    <div class="section-title">Restaurants to explore</div>
    <div class="chips" style="margin-bottom:18px">${chips.map(([k, l, dd]) => {
      if (k === 'f') return `<button class="chip" onclick="filterSheet()">${I.filter(16)} ${l} ${I.down(14)}</button>`;
      if (k === 'sort') return `<button class="chip ${S.sort !== 'Relevance' ? 'on' : ''}" onclick="sortSheet()">${l} ${I.down(14)}</button>`;
      return `<button class="chip ${S.chips[k] ? 'on' : ''}" onclick="S.chips['${k}']=!S.chips['${k}'];rerender()">${l}${S.chips[k] ? ' <span class="x">×</span>' : ''}</button>`;
    }).join('')}</div>
    ${list.length ? list.map(restCard).join('') : '<div class="empty">No restaurants match these filters</div>'}`;
}

function restCard(r) {
  const cheapest = Math.min(...r.menu.flatMap(c => c.items.map(i => quote(i))));
  const showTag = S.budget.setup && cheapest <= todayLeft();
  return `<button class="rcard" style="text-align:left;width:100%" onclick="go('rest',{id:'${r.id}'})">
    <div class="rimg"><img src="${IMG(r.img)}" alt=""><span class="fav">${I.heart(22)}</span><div class="offer">${r.offer} <small>${r.offerSub}</small></div></div>
    <div class="rinfo">
      <div class="rname">${r.name}</div>
      <div class="rmeta">${STAR}${r.rating} <span class="dot"></span> ${r.eta}</div>
      <div class="rcuis">${r.cuisines}</div>
      <div class="rcuis">${r.area} · ${r.km} km</div>
      ${showTag ? `<div class="rbudget"><span class="budget-tag">${I.check(12)} Meals from ${rupee(cheapest)} fit today</span></div>` : ''}
    </div></button>`;
}

function sortSheet() {
  const opts = ['Relevance', 'Delivery Time', 'Rating', 'Cost: Low to High'];
  openSheet(`<h3>Sort by</h3><div style="margin-top:12px">${opts.map(o => `
    <button class="row between" style="width:100%;padding:14px 0;border-bottom:1px solid var(--line-2);font-size:16px;font-weight:600" onclick="S.sort='${o}';closeSheet();rerender()">
      ${o}<span style="width:20px;height:20px;border-radius:50%;border:2px solid ${S.sort === o ? 'var(--orange)' : 'var(--line)'};display:flex;align-items:center;justify-content:center">${S.sort === o ? '<i style="width:10px;height:10px;border-radius:50%;background:var(--orange)"></i>' : ''}</span></button>`).join('')}</div>`);
}
function filterSheet() {
  const f = [['budget', 'Under ₹150'], ['fast', 'Fast Delivery'], ['r4', 'Ratings 4.0+'], ['veg', 'Pure Veg'], ['offers', 'Offers']];
  openSheet(`<h3>Filter</h3><div style="margin-top:12px">${f.map(([k, l]) => `
    <button class="row between" style="width:100%;padding:14px 0;border-bottom:1px solid var(--line-2);font-size:16px;font-weight:600" onclick="S.chips['${k}']=!S.chips['${k}'];filterSheet()">
      ${l}<span style="width:22px;height:22px;border-radius:6px;border:2px solid ${S.chips[k] ? 'var(--orange)' : 'var(--line)'};background:${S.chips[k] ? 'var(--orange)' : '#fff'};color:#fff;display:flex;align-items:center;justify-content:center">${S.chips[k] ? I.check(14) : ''}</span></button>`).join('')}</div>
    <div class="row gap12" style="margin-top:18px"><button class="cta ghost" style="height:48px" onclick="S.chips={};filterSheet()">Clear all</button><button class="cta" style="height:48px" onclick="closeSheet();rerender()">Apply</button></div>`);
}

function instamartHome() {
  return `${searchRow()}
    <div class="section-title">Late night cravings</div>
    <div class="im-grid">${INSTAMART.map(imItem).join('')}</div>
    <div class="section-title">Shop by category</div>
    <div class="wom">${[['Snacks', 'chips'], ['Drinks', 'lemonade'], ['Instant food', 'maggi'], ['Frozen', 'samosa'], ['Ice cream', 'icecream'], ['Coffee', 'coffee']].map(([n, i]) => `<div class="wom-item"><img src="${IMG(i)}" alt="">${n}</div>`).join('')}</div>`;
}
function imItem(p) {
  const q = S.im[p.id] || 0;
  const ctl = q ? `<div class="istep"><button onclick="imChange('${p.id}',-1)">−</button>${q}<button onclick="imChange('${p.id}',1)">+</button></div>`
    : `<button class="iadd" onclick="imChange('${p.id}',1)">ADD</button>`;
  return `<div class="im-item"><span class="eta">9 MINS</span><img src="${IMG(p.img)}" alt=""><div class="in">${p.name}</div><div class="iq">${p.qty}</div>
    <div class="ip">${rupee(p.price)}${ctl}</div></div>`;
}
function imChange(id, d) { S.im[id] = Math.max(0, (S.im[id] || 0) + d); if (!S.im[id]) delete S.im[id]; rerender(); }
function imLines() { return Object.entries(S.im).map(([id, qty]) => ({ ...INSTAMART.find(p => p.id === id), qty })); }
function imBill() {
  const lines = imLines(), total = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const delivery = total >= 99 ? 0 : 25, handling = 4;
  return { lines, total, delivery, handling, toPay: total + delivery + handling };
}
function imBar() {
  const b = imBill(); if (!b.lines.length) return '';
  const n = b.lines.reduce((s, l) => s + l.qty, 0);
  return `<div class="cart-bar im" onclick="imSheet()"><div><div>${n} item${n > 1 ? 's' : ''} · ${rupee(b.total)}</div><div class="cb-sub">Instamart · delivery in 9 mins</div></div><div class="row gap6">View Cart ${I.right(18)}</div></div>`;
}
function imSheet() {
  const b = imBill(), left = todayLeft(), after = left - b.toPay;
  openSheet(`<h3>Instamart cart</h3><div class="muted small">Delivering to ${locLabel()} in 9 mins</div>
    <div style="margin-top:12px">${b.lines.map(l => `<div class="ci" style="padding:10px 0"><img src="${IMG(l.img)}" style="width:40px;height:40px;border-radius:8px;object-fit:cover" alt=""><div class="cn">${l.name}<small>${l.qty} x ${rupee(l.price)}</small></div><div class="cpr">${rupee(l.price * l.qty)}</div></div>`).join('')}</div>
    <div class="bill-row"><span>Item Total</span><span>${rupee(b.total)}</span></div>
    <div class="bill-row"><span>Delivery Fee</span><span>${b.delivery ? rupee(b.delivery) : '<span class="strike">₹25</span> <b class="green">FREE</b>'}</span></div>
    <div class="bill-row"><span>Handling fee</span><span>${rupee(b.handling)}</span></div>
    <div class="bill-row total"><span>To Pay</span><span>${rupee(b.toPay)}</span></div>
    ${S.budget.setup ? `<div class="ds-budget ${after >= 0 ? 'ok' : 'over'}"><span class="bi-badge" style="background:${after >= 0 ? 'var(--green)' : 'var(--red)'}">${I.wallet(14)}</span><div style="flex:1"><div class="small bold">${after >= 0 ? rupee(after) + ' left for today after this' : rupee(-after) + ' over today · tomorrow becomes ' + rupee(tomorrowAllowance(b.toPay))}</div><div class="xs muted">Stocking up costs less than ordering snacks every night</div></div></div>` : ''}
    <button class="cta" style="margin-top:16px;background:var(--green)" onclick="imPlace()">Place order · ${rupee(b.toPay)}</button>`);
}
function imPlace() {
  const b = imBill();
  S.orders.push({ day: TODAY, rest: 'Instamart', item: b.lines.map(l => (l.qty > 1 ? l.qty + ' x ' : '') + l.name).join(', '), amt: b.toPay, img: b.lines[0].img, im: true });
  S.im = {}; closeSheet(); rerender();
  toast(`Instamart order placed · arriving in 9 mins`);
}
function dineoutHome() {
  const d = [['Bikanervala', 'thali', 'Flat 20% off on bills above ₹799', '₹400 for two'], ['Olio - The Wood Fired Pizzeria', 'pizza', '1 + 1 on pizzas, Mon to Thu', '₹700 for two'], ['Blue Tokai Coffee Roasters', 'coffee', 'Students: 15% off before 6 PM', '₹700 for two']];
  return `${searchRow()}<div class="section-title">Dine out with friends</div>
    ${d.map(([n, i, o, c]) => `<div class="dine-card"><img src="${IMG(i)}" alt=""><div class="dc"><div class="row between"><b style="font-size:17px">${n}</b><span class="rating">${STAR}4.3</span></div>
      <div class="muted small" style="margin-top:4px">${c} · 1.4 km</div><div class="pill green" style="margin-top:8px">${o}</div></div></div>`).join('')}`;
}
function scenesHome() {
  const e = [['Open Mic Night', 'coffee', 'Fri, 8 PM · Free'], ['Stand-up Saturday', 'pizza', 'Sat, 9 PM · ₹199'], ['Food Truck Fest', 'burger', 'Sun, 5 PM · Free'], ['Dessert Trail', 'cake', 'Sun, 6 PM · ₹149']];
  return `${searchRow()}<div class="section-title">Happening this weekend</div>
    <div class="scene-grid">${e.map(([n, i, t]) => `<div class="scene"><img src="${IMG(i)}" alt=""><div class="sc"><b>${n}</b><span>${t}</span></div></div>`).join('')}</div>`;
}

/* ============================================================
   SEARCH
   ============================================================ */
SCREENS.search = {
  html(p) {
    return `<div class="topbar shadow"><button class="back" onclick="back()">${I.back()}</button>
      <div class="search" style="height:44px;box-shadow:none;flex:1">${I.search(18)}<input id="q" value="${p.q || ''}" placeholder="Search for restaurants and food" style="border:0;outline:0;flex:1;font-size:15px;background:transparent"></div></div>
      <div class="scroll" id="results"></div>`;
  },
  mount(el, p) {
    const q = el.querySelector('#q'), res = el.querySelector('#results');
    const draw = () => {
      const t = q.value.trim().toLowerCase();
      if (!t) { res.innerHTML = `<div class="section-title">Popular cuisines</div><div class="chips" style="flex-wrap:wrap">${WOM.map(([n]) => `<button class="chip" onclick="document.getElementById('q').value='${n}';document.getElementById('q').dispatchEvent(new Event('input'))">${n}</button>`).join('')}</div>`; return; }
      const dishes = ALL_DISHES.filter(d => (d.name + ' ' + d.rest.cuisines + ' ' + d.rest.name).toLowerCase().includes(t) || (t === 'rolls' && d.name.toLowerCase().includes('roll')) || (t === 'cake' && d.t === 'dessert') || (t === 'chaat' && d.t === 'snack') || (t === 'thali' && /thali/i.test(d.name))).filter(d => !S.vegOnly || d.veg);
      res.innerHTML = dishes.length ? `<div class="section-sub" style="margin-top:14px">${dishes.length} dishes</div>` + dishes.map(d => `
        <button class="dish" style="width:100%;text-align:left" onclick="go('rest',{id:'${d.rest.id}'})">
          <div class="di"><span class="${d.veg ? 'veg' : 'nonveg'}"></span><div class="dn">${d.name}</div>
            <div class="muted small">${d.rest.name} · ${STAR.replace('star"', 'star" style="width:14px;height:14px"')} ${d.rest.rating} · ${d.rest.eta}</div>
            <div class="dp">${rupee(d.price)}</div>
            <div style="margin-top:6px">${budgetTag(quote(d))}</div></div>
          <div class="dimg" style="width:96px"><img src="${IMG(d.img)}" style="width:96px;height:96px" alt=""></div></button>`).join('') : `<div class="empty">No results for "${q.value}"</div>`;
    };
    q.addEventListener('input', draw); draw();
    if (!p.q) setTimeout(() => q.focus(), 300);
  }
};

/* ============================================================
   RESTAURANT MENU
   ============================================================ */
SCREENS.rest = {
  html(p) {
    const r = restById(p.id);
    return `<div class="topbar"><button class="back" onclick="back()">${I.back()}</button><div style="flex:1"></div>${I.search(22)}<span style="width:12px"></span>${I.share(22)}</div>
    <div class="scroll">
      <div class="rest-head">
        <h2>${r.name}</h2>
        <div class="rh-meta">${STAR}${r.rating} (${(r.rating * 830 | 0)}+ ratings) <span class="dot"></span> ${rupee(r.cft)} for two</div>
        <div class="rh-cuis">${r.cuisines.split(',').slice(0, 2).join(', ')}</div>
        <div class="rh-tl"><div class="line"><i></i><b></b><i></i></div>
          <div><div><b>Outlet</b> <span class="muted">${r.area}</span></div><div style="margin-top:10px"><b>${r.eta}</b> <span class="muted">· Delivery to ${locLabel()}</span></div></div></div>
        ${S.budget.setup ? `<div class="row gap8" style="margin-top:14px;padding-top:12px;border-top:1px dashed var(--line)"><span class="bi-badge" style="width:24px;height:24px;border-radius:7px">${I.wallet(14)}</span><span class="small semi">${rupee(Math.max(0, todayLeft()))} left in today's budget</span></div>` : ''}
      </div>
      <div class="offers-row">
        <div class="offer-card"><div class="oi">%</div><div><div class="ot">${COUPON.title}</div><div class="os">USE ${COUPON.code} · ${COUPON.sub.split('·')[1]}</div></div></div>
        <div class="offer-card"><div class="oi">${I.gift(18)}</div><div><div class="ot">No hidden fees</div><div class="os">Delivery and convenience fees shown upfront</div></div></div>
      </div>
      <div class="menu-label">— MENU —</div>
      <div class="menu-search">${I.search(18)} Search for dishes</div>
      <div class="chips menu-chips">${menuChips()}</div>
      ${r.menu.map(c => { const items = c.items.filter(menuFilter); return items.length ? `<div class="menu-cat">${c.cat} (${items.length}) ${I.down(18)}</div>
        ${items.map(d => dishRow(d)).join('')}` : ''; }).join('') || '<div class="empty">No dishes match these filters</div>'}
      <div style="height:30px"></div>
    </div>
    ${cartBar()}`;
  }
};
function menuChips() {
  const f = S.menuF || {};
  const c = (k, label) => `<button class="chip ${f[k] ? 'on' : ''}" onclick="S.menuF.${k}=!S.menuF.${k};${k === 'veg' ? 'S.menuF.nonveg=false;' : k === 'nonveg' ? 'S.menuF.veg=false;' : ''}rerender()">${label}${f[k] ? ' <span class="x">×</span>' : ''}</button>`;
  return (S.budget.setup ? c('fits', `${I.wallet(15)} Fits ${rupee(Math.max(0, todayLeft()))} budget`) : '')
    + c('veg', '<span class="veg"></span> Veg') + c('nonveg', '<span class="nonveg"></span> Non-veg') + c('best', 'Bestseller');
}
function menuFilter(d) {
  const f = S.menuF || {};
  if (S.vegOnly && !d.veg) return false;
  if (f.veg && !d.veg) return false;
  if (f.nonveg && d.veg) return false;
  if (f.best && !d.best) return false;
  if (f.fits && quote(d) > todayLeft()) return false;
  return true;
}
function dishSheet(id) {
  const d = dishById(id), pay = quote(d), left = todayLeft(), after = left - pay;
  openSheet(`<img class="ds-img" src="${IMG(d.img)}" alt="">
    <div class="row gap6" style="margin-top:14px"><span class="${d.veg ? 'veg' : 'nonveg'}"></span>${d.best ? '<span class="xs bold" style="color:var(--orange)">Bestseller</span>' : ''}</div>
    <h3 style="margin-top:6px">${d.name}</h3>
    <div class="row gap8" style="margin-top:4px"><span class="bold" style="font-size:17px">${rupee(d.price)}</span><span class="dr-pill">★ ${d.rating} (${d.votes})</span></div>
    <p class="muted" style="margin:10px 0 0;line-height:1.4">${d.desc}</p>
    ${S.budget.setup ? `<div class="ds-budget ${after >= 0 ? 'ok' : 'over'}"><span class="bi-badge" style="background:${after >= 0 ? 'var(--green)' : 'var(--red)'}">${I.wallet(14)}</span>
      <div style="flex:1"><div class="small bold">${after >= 0 ? `Fits today's budget` : `${rupee(-after)} over today's budget`}</div>
      <div class="xs muted">You pay ${rupee(pay)} with ${COUPON.code} · ${after >= 0 ? rupee(after) + ' left after this' : 'tomorrow becomes ' + rupee(tomorrowAllowance(pay))}</div></div></div>` : ''}
    <button class="cta" style="margin-top:18px;background:var(--green)" onclick="addToCart('${d.id}');closeSheet();rerender()">Add item · ${rupee(d.price)}</button>`);
}
function dishRow(d) {
  const q = S.cart.items[d.id] || 0;
  const control = q ? `<div class="stepper bump"><button onclick="event.stopPropagation();changeQty('${d.id}',-1);rerender()">−</button>${q}<button onclick="event.stopPropagation();addToCart('${d.id}',true);rerender()">+</button></div>`
    : `<button class="add-btn" onclick="addToCart('${d.id}',true);rerender()">ADD</button>`;
  return `<div class="dish">
    <div class="di"><span class="${d.veg ? 'veg' : 'nonveg'}"></span>${d.best ? ' <span class="xs bold" style="color:var(--orange);margin-left:4px">Bestseller</span>' : ''}
      <div class="dn" onclick="dishSheet('${d.id}')">${d.name}</div>
      <div class="dp">${rupee(d.price)}</div>
      <div class="dr">${I.check(0)}★ ${d.rating} <span class="muted" style="font-weight:500">(${d.votes})</span></div>
      <div style="margin-top:6px">${budgetTag(quote(d))}</div>
      <div class="dd">${d.desc}</div></div>
    <div class="dimg"><img src="${IMG(d.img)}" alt="" onclick="dishSheet('${d.id}')">${control}${d.price >= 149 ? '<div class="cz">Customisable</div>' : ''}</div>
  </div>`;
}

/* ============================================================
   CART
   ============================================================ */
SCREENS.cart = {
  html() {
    const lines = cartLines();
    if (!lines.length) return `<div class="topbar shadow"><button class="back" onclick="back()">${I.back()}</button><h1>Cart</h1></div><div class="empty"><div style="font-size:18px;font-weight:700;color:var(--ink)">Your cart is empty</div><div style="margin-top:6px">Add something from a restaurant to start</div><button class="cta" style="margin-top:18px" onclick="tab('home')">Browse restaurants</button></div>`;
    const r = restById(S.cart.rest), b = bill(lines, r.km);
    return `<div class="cart-top"><button class="back" onclick="back()" style="margin-left:-6px">${I.back()}</button>
      <div style="flex:1"><div class="ct-name">${r.name}</div><div class="ct-sub">${r.eta} to ${locLabel()}${S.loc.name === 'IMT Ghaziabad' ? ' · Room 214' : ''}</div></div></div>
      ${b.saved ? `<div class="saved-banner">${rupee(b.saved)} saved! With Student Rewards</div>` : ''}
      <div class="scroll cart-bg">
        ${budgetImpact(b, lines)}
        <div class="blk">
          ${lines.map(l => `<div class="ci"><span class="${l.veg ? 'veg' : 'nonveg'}" style="margin-top:4px"></span>
            <div class="cn">${l.name}<small>${rupee(l.price)}</small></div>
            <div class="stepper sm"><button onclick="changeQty('${l.id}',-1);rerender()">−</button>${l.qty}<button onclick="addToCart('${l.id}',true);rerender()">+</button></div>
            <div class="cpr">${rupee(l.price * l.qty)}</div></div>`).join('')}
          <button class="addmore" onclick="go('rest',{id:'${r.id}'})">${I.plus(16)} Add more items</button>
        </div>
        <div class="blk"><div class="coupon-row"><span class="ci2">%</span><div style="flex:1">
          ${b.discount ? `<div class="bold">You saved ${rupee(b.discount)} with '${COUPON.code}'</div><div class="xs muted">${COUPON.sub}</div>` : `<div class="bold">Add ₹${99 - b.itemTotal} more to unlock ${COUPON.code}</div><div class="xs muted">${COUPON.title}</div>`}
          </div>${b.discount ? '<span class="pill green">Applied</span>' : ''}</div></div>
        <div class="blk"><h3>Delivery instructions</h3><div class="instr"><div>Avoid ringing bell</div><div>Leave at hostel gate</div><div>Directions to reach</div><div>Avoid calling</div></div></div>
        <div class="blk"><h3>Bill Details</h3>
          <div class="bill-row"><span>Item Total</span><span>${rupee(b.itemTotal)}</span></div>
          ${b.distance ? `<div class="bill-row"><span>Distance charge · ${r.km} km</span><span>${rupee(b.distance)}</span></div>` : ''}
          <div class="bill-row"><span class="u">Delivery Fee | ${r.km} kms</span><span>${rupee(b.delivery)}</span></div>
          <div class="bill-row"><span class="u">Convenience fee</span><span>${rupee(b.convenience)}</span></div>
          ${b.discount ? `<div class="bill-row"><span>Item Discount</span><span class="green">−${rupee(b.discount)}</span></div>` : ''}
          <div class="bill-row"><span class="u">Platform fee</span><span>${rupee(b.platform)}</span></div>
          <div class="bill-row"><span class="u">GST and Restaurant Charges</span><span>${rupee(b.gst)}</span></div>
          <div class="bill-row total"><span>To Pay</span><span>${rupee(b.toPay)}</span></div>
        </div>
        <div class="blk small muted" style="line-height:1.4"><b style="color:var(--ink)">Review your order and address details to avoid cancellations</b><br>Orders cannot be cancelled once packed for delivery.</div>
        <div style="height:16px"></div>
      </div>
      <div class="pay-bar">
        <div class="pay-using"><span class="pu-ico">UPI</span><div style="flex:1"><div class="xs muted">PAY USING</div><div class="bold">UPI · Google Pay</div></div><span class="bold" style="color:var(--orange)">Change</span></div>
        <div class="slide" id="slide"><div class="fill"></div><div class="knob">${sv('<path d="M6 7l5 5-5 5M13 7l5 5-5 5"/>', 22)}</div><span>Slide to Pay | ${rupee(b.toPay)}</span></div>
      </div>`;
  },
  mount(el) { const s = el.querySelector('#slide'); if (s) slideToPay(s); }
};

function budgetImpact(b, lines) {
  if (!S.budget.setup) {
    return `<div class="blk budget-impact" onclick="go('bbIntro')"><div class="bi-head"><div class="bi-title"><span class="bi-badge">${I.wallet(16)}</span>Track this order with Budget Buddy</div>${I.right(18)}</div>
      <div class="bi-text">Set a monthly food budget and see how every order fits.</div></div>`;
  }
  const left = todayLeft(), after = left - b.toPay;
  const st = after >= 0 ? 'ok' : 'over';
  const pctUsed = Math.min(1, (dailyAllowance() - after) / Math.max(1, dailyAllowance()));
  let swapHtml = '';
  if (after < 0) {
    const big = lines.slice().sort((a, b2) => b2.price - a.price).find(l => SWAPS[l.id]);
    if (big) {
      const alt = dishById(SWAPS[big.id]);
      const altLines = lines.map(l => l.id === big.id ? { ...alt, qty: l.qty } : l);
      const altPay = alt.rest.id === big.rest.id ? bill(altLines, alt.rest.km).toPay : quote(alt);
      swapHtml = `<div class="bi-swap"><img src="${IMG(alt.img)}" alt=""><div><div class="small bold">${alt.name}</div><div class="xs muted">${alt.rest.id === big.rest.id ? 'Same restaurant' : alt.rest.name} · ★ ${alt.rating} · pay ${rupee(altPay)}</div></div>
        <button onclick="swapItem('${big.id}','${alt.id}')">SWAP</button></div>`;
    }
  }
  return `<div class="blk budget-impact ${st}">
    <div class="bi-head"><div class="bi-title"><span class="bi-badge" style="background:${after >= 0 ? 'var(--green)' : 'var(--red)'}">${I.wallet(16)}</span>${after >= 0 ? 'Fits your budget for today' : rupee(-after) + ' over today\'s budget'}</div>
      <span class="small bold" style="color:${after >= 0 ? 'var(--green-dark)' : 'var(--red)'}">${after >= 0 ? rupee(after) + ' left' : ''}</span></div>
    <div class="meter ${after >= 0 ? '' : 'red'}" style="margin-top:12px"><i style="width:${pctUsed * 100}%"></i></div>
    <div class="kv"><span>Today ${rupee(dailyAllowance())}</span><span>This order <b>${rupee(b.toPay)}</b></span></div>
    <div class="bi-text">${after >= 0
      ? `You'll still have ${rupee(monthLeft() - b.toPay)} for the remaining ${DAYS_LEFT} days of ${MONTH_NAME}.`
      : `Tomorrow's budget becomes <b>${rupee(tomorrowAllowance(b.toPay))}</b> instead of ${rupee(dailyAllowance())}.`}</div>
    ${swapHtml}
  </div>`;
}
function swapItem(fromId, toId) {
  const q = S.cart.items[fromId] || 1;
  const to = dishById(toId);
  if (to.rest.id !== S.cart.rest) S.cart = { rest: to.rest.id, items: {} };
  delete S.cart.items[fromId];
  S.cart.items[toId] = (S.cart.items[toId] || 0) + q;
  toast(`Swapped to ${to.name}`);
  rerender();
}

function slideToPay(s) {
  const knob = s.querySelector('.knob'), fill = s.querySelector('.fill');
  let startX = 0, dx = 0, drag = false;
  const max = () => s.clientWidth - knob.clientWidth - 8;
  const setX = x => { knob.style.transform = `translateX(${x}px)`; fill.style.width = (x + 40) + 'px'; };
  const done = () => { knob.style.transition = fill.style.transition = 'all .25s'; setX(max()); setTimeout(placeOrder, 250); };
  knob.addEventListener('pointerdown', e => { drag = true; startX = e.clientX; knob.setPointerCapture(e.pointerId); knob.style.transition = fill.style.transition = 'none'; });
  knob.addEventListener('pointermove', e => { if (!drag) return; dx = Math.max(0, Math.min(max(), e.clientX - startX)); setX(dx); });
  knob.addEventListener('pointerup', () => { if (!drag) return; drag = false; if (dx > max() * 0.75) done(); else { knob.style.transition = fill.style.transition = 'all .25s'; setX(0); dx = 0; } });
  s.addEventListener('click', e => { if (e.target === s || e.target.tagName === 'SPAN') done(); });
}

function placeOrder() {
  const lines = cartLines(), r = restById(S.cart.rest), b = bill(lines, r.km);
  const before = todayLeft();
  S.orders.push({ day: TODAY, rest: r.name, item: lines.map(l => (l.qty > 1 ? l.qty + ' x ' : '') + l.name).join(', '), amt: b.toPay, img: lines[0].img });
  S.lastOrder = { rest: r, lines, bill: b, before };
  S.cart = { rest: null, items: {} };
  const ov = document.createElement('div');
  ov.className = 'placed';
  ov.innerHTML = `<div class="tick">${sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 48, 'stroke-width="3"')}</div><h2>Order placed</h2><div style="opacity:.9">${r.name} · ${rupee(b.toPay)} paid</div>`;
  app.appendChild(ov);
  setTop('#1BA672', true);
  setTimeout(() => { S.stack = [{ name: 'track' }]; render('fade'); }, 1700);
}

/* ============================================================
   TRACKING
   ============================================================ */
SCREENS.track = {
  html() {
    const o = S.lastOrder; if (!o) return '';
    const after = todayLeft();
    return `<div class="topbar"><button class="back" onclick="tab('home')">${I.back()}</button><h1>${o.rest.name}</h1><span class="small bold" style="color:var(--orange)">HELP</span></div>
    <div class="scroll" style="background:var(--bg)">
      <div class="map">${mapSvg()}</div>
      <div class="card track-card">
        <div class="row between"><div><div class="small muted semi">Arriving in</div><div class="eta-big" id="eta">${parseInt(o.rest.eta)} mins</div></div><span class="pill green">On time</span></div>
        <div class="small semi" style="margin-top:8px" id="stage">Order confirmed · Restaurant is preparing your food</div>
        <div class="progress-steps"><i class="on"></i><i id="p2"></i><i id="p3"></i><i id="p4"></i></div>
        <div class="rider"><div class="rav">AK</div><div style="flex:1"><div class="bold">Ankit is your delivery partner</div><div class="xs muted">4.8 ★ · 1,200+ deliveries</div></div><span class="circle-btn">${I.phone(18)}</span></div>
      </div>
      <div class="blk budget-impact ${after >= 0 ? 'ok' : 'over'}" style="margin-top:12px">
        <div class="bi-head"><div class="bi-title"><span class="bi-badge" style="background:${after >= 0 ? 'var(--green)' : 'var(--red)'}">${I.wallet(16)}</span>Budget updated</div><button class="small bold" style="color:var(--orange)" onclick="tab('budget')">VIEW</button></div>
        <div class="bi-text">${after >= 0 ? `${rupee(after)} left for today. ${rupee(monthLeft())} left for ${MONTH_NAME}.` : `${rupee(-after)} over today. Tomorrow's budget is ${rupee(tomorrowAllowance())}.`}</div>
        ${after >= 0 ? `<div class="row gap8" style="margin-top:10px"><span class="pill green">${I.check(12)} ${streakDays() + 1}-day streak</span><span class="pill orange">+20 Student Rewards points</span></div>` : ''}
      </div>
      <div class="blk"><h3>Order summary</h3>${o.lines.map(l => `<div class="bill-row"><span>${l.qty} x ${l.name}</span><span>${rupee(l.price * l.qty)}</span></div>`).join('')}
        <div class="bill-row total"><span>Paid via UPI</span><span>${rupee(o.bill.toPay)}</span></div></div>
    </div>`;
  },
  mount() {
    const stages = ['Order confirmed · Restaurant is preparing your food', 'Food is ready · Ankit is at the restaurant', 'Picked up · On the way to ' + locLabel(), 'Almost there · Ankit is near the hostel gate'];
    let i = 0, eta = parseInt(S.lastOrder.rest.eta);
    const t = setInterval(() => {
      const st = document.getElementById('stage'); if (!st) return clearInterval(t);
      i++; if (i > 3) return clearInterval(t);
      st.textContent = stages[i]; document.getElementById('p' + (i + 1)).classList.add('on');
      eta = Math.max(2, eta - 6); document.getElementById('eta').textContent = eta + ' mins';
      const rider = document.getElementById('riderDot'); if (rider) rider.setAttribute('transform', `translate(${-i * 55},${i * 38})`);
    }, 2600);
    setTimeout(() => toast(`${rupee(S.lastOrder.bill.toPay)} added to your ${MONTH_NAME} budget`), 600);
  }
};
function mapSvg() {
  return `<svg viewBox="0 0 390 300" preserveAspectRatio="xMidYMid slice">
    <rect width="390" height="300" fill="#E9EEF1"/>
    <g stroke="#fff" stroke-width="14" fill="none"><path d="M-10 70 H400"/><path d="M-10 200 H400"/><path d="M90 -10 V310"/><path d="M270 -10 V310"/><path d="M-10 290 L400 120"/></g>
    <g fill="#D6E7D3"><rect x="110" y="90" width="140" height="92" rx="8"/><rect x="290" y="210" width="90" height="80" rx="8"/><rect x="10" y="90" width="64" height="92" rx="8"/></g>
    <text x="180" y="140" text-anchor="middle" font-size="12" fill="#6b8a68" font-family="Outfit" font-weight="600">Campus</text>
    <path d="M320 40 C 300 90, 280 120, 270 160 S 180 200, 140 230" stroke="#02060C" stroke-width="4" fill="none" stroke-dasharray="2 8" stroke-linecap="round"/>
    <g transform="translate(320 40)"><circle r="16" fill="#FF5200"/><path d="M-6 -2h12l-1 8h-10z" fill="#fff"/></g>
    <g transform="translate(140 230)"><circle r="16" fill="#02060C"/><path d="M-6 2l6-6 6 6v6h-12z" fill="#fff"/></g>
    <g id="riderDot" style="transition:transform 1.2s ease"><g transform="translate(318 70)"><circle r="13" fill="#1BA672" stroke="#fff" stroke-width="3"/><circle r="4" fill="#fff"/></g></g>
  </svg>`;
}

/* ============================================================
   BUDGET BUDDY – intro + onboarding
   ============================================================ */
SCREENS.bbIntro = {
  html() {
    return `<div class="topbar"><button class="back" onclick="S.stack.length?back():tab('home')">${I.back()}</button></div>
    <div class="scroll" style="padding:0 20px">
      <div class="intro-art"><img class="ia-plate" src="${IMG('thali')}" alt="">
        <div style="font-size:13px;font-weight:700;letter-spacing:1px;opacity:.9">NEW</div>
        <div style="font-size:30px;font-weight:800;line-height:1.05;margin-top:6px;letter-spacing:-.6px">Budget<br>Buddy</div>
      </div>
      <h2 style="font-size:24px;font-weight:800;margin:0;letter-spacing:-.4px">Eat well all month, on your budget</h2>
      <p class="muted" style="margin:8px 0 22px;line-height:1.4">Set your monthly food budget once. We'll show what you can spend each day and find the best meals for it.</p>
      <div class="feat"><span class="fi">${I.wallet(20)}</span><div><div class="ft">A daily limit that adjusts</div><div class="fs">Spend less today, get more tomorrow</div></div></div>
      <div class="feat"><span class="fi">${I.tag(20)}</span><div><div class="ft">Meals under your limit</div><div class="fs">Ask for "dinner under ₹120" and get options with coupons applied</div></div></div>
      <div class="feat"><span class="fi">${I.swap(20)}</span><div><div class="ft">Cheaper swaps</div><div class="fs">Same dish, better price, nearby</div></div></div>
      <div class="feat"><span class="fi">${I.gift(20)}</span><div><div class="ft">Rewards for staying on track</div><div class="fs">Earn Student Rewards points for every on-budget day</div></div></div>
    </div>
    <div class="cta-wrap"><button class="cta" onclick="go('bbSetup',{step:1})">Set my budget</button></div>`;
  }
};

const OB = { monthly: 3000, payday: '1st', mess: 'skip', meals: ['Dinner', 'Late night'], consent: true };
SCREENS.bbSetup = {
  html(p) {
    const step = p.step;
    const steps = `<div class="ob-steps">${[1, 2, 3].map(i => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>`;
    let body = '';
    if (step === 1) {
      body = `<h2>How much do you spend on food in a month?</h2><p class="lead">Only food outside your mess. You can change this anytime.</p>
        <div class="amount-display" id="amt">${rupee(OB.monthly)}<small> /month</small></div>
        <div class="per-day" id="perday">About ${rupee(OB.monthly / 30)} a day</div>
        <input type="range" id="rng" min="1000" max="30000" step="500" value="${OB.monthly}">
        <div class="presets">${[2000, 3000, 5000, 10000].map(v => `<button class="${OB.monthly === v ? 'on' : ''}" onclick="OB.monthly=${v};rerender()">${rupee(v)}</button>`).join('')}</div>
        <div style="margin-top:18px;display:flex;align-items:center;gap:10px;border:1.5px solid var(--line,#e4e4e4);border-radius:12px;padding:0 14px;height:52px">
          <span class="bold" style="font-size:18px">₹</span>
          <input id="amtIn" type="number" inputmode="numeric" min="500" max="100000" step="100" placeholder="Or type your own amount" value="${[2000, 3000, 5000, 10000].includes(OB.monthly) ? '' : OB.monthly}" style="flex:1;border:0;outline:0;font:inherit;font-size:16px;background:transparent"
            onchange="setMonthly(this.value)" onkeydown="if(event.key==='Enter'){setMonthly(this.value)}"></div>
        <div class="xs muted" style="margin-top:8px">Anything from ₹500 to ₹1,00,000 a month</div>`;
    } else if (step === 2) {
      body = `<h2>When does your money come in?</h2><p class="lead">We plan your month from this date.</p>
        <div class="opt-grid">${[['1st', 'Start of month'], ['5th', 'First week'], ['15th', 'Mid month'], ['Varies', 'No fixed date']].map(([v, s]) => `<button class="opt ${OB.payday === v ? 'on' : ''}" onclick="OB.payday='${v}';rerender()">${v}<small>${s}</small></button>`).join('')}</div>
        <div class="bold" style="margin:24px 0 10px">Do you have a mess plan?</div>
        <div class="opt-grid">${[['yes', 'Yes, I eat there'], ['skip', 'Yes, but I skip it'], ['no', 'No mess']].map(([v, s]) => `<button class="opt ${OB.mess === v ? 'on' : ''}" onclick="OB.mess='${v}';rerender()">${s}</button>`).join('')}</div>`;
    } else {
      body = `<h2>Which meals do you usually order?</h2><p class="lead">We'll suggest options at these times.</p>
        <div class="opt-grid">${['Breakfast', 'Lunch', 'Dinner', 'Late night'].map(v => `<button class="opt ${OB.meals.includes(v) ? 'on' : ''}" onclick="OB.meals.includes('${v}')?OB.meals.splice(OB.meals.indexOf('${v}'),1):OB.meals.push('${v}');rerender()">${v}</button>`).join('')}</div>
        <div class="consent"><div style="flex:1"><div class="ttl">Track spends from my Swiggy orders</div><div class="sub">Food, Instamart and Dineout orders are added automatically. Only you can see this.</div></div>
          <button onclick="OB.consent=!OB.consent;rerender()"><span class="switch ${OB.consent ? 'on' : ''}" style="width:40px;height:22px;display:block"></span></button></div>`;
    }
    return `<div class="topbar"><button class="back" onclick="back()">${I.back()}</button><div style="flex:1"></div><span class="small muted semi">Step ${step} of 3</span></div>
      <div class="ob">${steps}${body}</div>
      <div class="cta-wrap"><button class="cta" ${step === 3 && !OB.meals.length ? 'disabled' : ''} onclick="${step < 3 ? `go('bbSetup',{step:${step + 1}})` : 'finishSetup()'}">${step < 3 ? 'Continue' : 'Start Budget Buddy'}</button></div>`;
  },
  mount(el) {
    const r = el.querySelector('#rng'); if (!r) return;
    const paint = () => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); paint();
    r.addEventListener('input', () => { OB.monthly = +r.value; paint(); el.querySelector('#amt').innerHTML = rupee(OB.monthly) + '<small> /month</small>'; el.querySelector('#perday').textContent = `About ${rupee(OB.monthly / 30)} a day`; el.querySelectorAll('.presets button').forEach(b => b.classList.toggle('on', b.textContent === rupee(OB.monthly))); });
  }
};
// Typed amount: keep it between ₹500 and ₹1,00,000 and round to the nearest ₹100.
function setMonthly(v) {
  const n = Math.round((+v || OB.monthly) / 100) * 100;
  OB.monthly = Math.min(100000, Math.max(500, n));
  rerender();
}
// Make the slider work when re-rendered with the stepper. (Inline handlers call these.)
function finishSetup() {
  Object.assign(S.budget, { setup: true, monthly: OB.monthly, payday: OB.payday, mess: OB.mess, meals: OB.meals.slice(), consent: OB.consent });
  S.stack = []; S.tab = 'budget'; S.chat = []; S.askN = 0; render('fade');
  setTimeout(() => toast(`We found ${S.orders.length} orders this month. Your plan is ready.`), 400);
}

/* ============================================================
   BUDGET BUDDY – dashboard
   ============================================================ */
function streakDays() {
  let n = 0;
  for (let d = TODAY - 1; d >= TODAY - 7; d--) {
    const s = S.orders.filter(o => o.day === d).reduce((a, o) => a + o.amt, 0);
    if (s <= dailyAllowance() + 10) n++; else break;
  }
  return n;
}
SCREENS.budget = {
  html() {
    if (!S.budget.setup) return SCREENS.bbIntro.html() .replace('<div class="cta-wrap">', '<div class="cta-wrap" style="padding-bottom:12px">') + bottomNav();
    const allow = dailyAllowance(), left = todayLeft(), st = budgetState(left), ml = monthLeft();
    const w = weekSpend(), maxW = Math.max(...w, S.budget.monthly / 4.4);
    const planW = S.budget.monthly / (MONTH_DAYS / 7);
    const monthEndAlert = TODAY >= 15 || ml / DAYS_LEFT < S.budget.monthly / MONTH_DAYS * 0.8;
    const days = [];
    for (let d = TODAY - 5; d <= TODAY; d++) {
      const s = S.orders.filter(o => o.day === d).reduce((a, o) => a + o.amt, 0);
      days.push({ d, s, cls: d === TODAY ? 'today' : s === 0 ? 'ok' : s <= allow + 10 ? 'ok' : 'over' });
    }
    const recent = S.orders.slice().sort((a, b) => b.day - a.day).slice(0, 5);
    return `
    <div class="scroll" style="background:var(--bg)">
      <div class="bb-head">
        <div class="topbar"><h1 style="color:#fff">Budget Buddy</h1><button onclick="budgetSettings()" style="color:#fff">${I.settings(22)}</button></div>
        <div class="bb-hero">
          <div><div class="lbl">${left >= 0 ? 'Left for today' : 'Over today\'s budget'}</div><div class="big">${rupee(Math.abs(left))}</div>
            <div class="sub">${rupee(ml)} left · ${DAYS_LEFT} days to go</div></div>
          ${ring(Math.max(0, left) / Math.max(1, allow), 96, 10, '#fff', 'rgba(255,255,255,.3)', `<text x="48" y="46" text-anchor="middle" font-size="12" font-weight="600" fill="#fff" opacity=".9">TODAY</text><text x="48" y="64" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">${rupee(allow)}</text>`)}
        </div>
      </div>
      <div class="card bb-float">
        <div class="row between"><span class="bold">${MONTH_NAME} budget</span><span class="small muted semi">${rupee(spentMonth())} of ${rupee(S.budget.monthly)}</span></div>
        <div class="meter ${ml < 0 ? 'red' : ''}" style="margin-top:10px"><i style="width:${Math.min(100, spentMonth() / S.budget.monthly * 100)}%"></i><span class="mark" style="left:${TODAY / MONTH_DAYS * 100}%"></span></div>
        <div class="kv"><span>Spent <b>${rupee(spentMonth())}</b></span><span>Today is day ${TODAY} of ${MONTH_DAYS}</span></div>
      </div>

      <div class="ask-box">
        <div class="bold" style="margin-bottom:10px">What do you feel like eating?</div>
        <div class="ask-input" onclick="go('chat')"><span class="muted" style="flex:1">Try "${quickAsks()[0]}"</span><span class="send">${I.send(18)}</span></div>
        <div class="sugg">${quickAsks().map(q => `<button onclick="go('chat',{q:'${q}'})">${q}</button>`).join('')}</div>
      </div>

      ${monthEndAlert ? `<div class="mode-card" onclick="go('monthEnd')"><span style="width:40px;height:40px;border-radius:12px;background:rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center">${I.moon(20)}</span>
        <div style="flex:1"><div class="t1">Month-end mode</div><div class="t2">Meals under ₹150, Instamart stock-ups and group orders</div></div>${I.right(18)}</div>` : ''}

      <div class="section-title" style="margin-top:20px">This week</div>
      <div class="card" style="margin:0 16px;padding:14px">
        <div class="row between"><span class="bold">${streakDays()}-day streak</span><span class="pill orange">${I.gift(12)} ${streakDays() * 20} pts</span></div>
        <div class="xs muted" style="margin-top:4px">Stay within your daily budget to keep it going</div>
        <div class="streak">${days.map(x => `<span class="${x.cls}">${x.d === TODAY ? 'Today' : x.d}</span>`).join('')}</div>
      </div>

      <div class="section-title">Spends by week</div>
      <div class="card" style="margin:0 16px;padding:14px 14px 10px">
        <div class="xs muted semi">Dashed line: your plan of ${rupee(planW)} a week</div>
        <div style="position:relative">
          <div class="plan-line" style="bottom:${planW / maxW * 92 + 40}px"></div>
          <div class="week-bars">${w.map((v, i) => { const isNow = i === Math.floor((TODAY - 1) / 7); const future = i > Math.floor((TODAY - 1) / 7); return `<div class="wb"><span class="amt">${future ? '' : rupee(v)}</span><div class="bar ${v > planW ? 'hi' : ''} ${isNow ? 'now' : ''}" style="height:${future ? 4 : Math.max(4, v / maxW * 92)}px;${future ? 'background:#EEE' : ''}"></div><span class="wl">${i === 4 ? '29-31' : 'W' + (i + 1)}</span></div>`; }).join('')}</div>
        </div>
        ${w[0] > planW * 1.5 ? `<div class="small" style="margin-top:12px;padding:10px;border-radius:10px;background:var(--amber-soft);color:#8a4b14"><b>${Math.round(w[0] / S.budget.monthly * 100)}% of your budget went in week 1.</b> Spreading it out keeps ₹90+ a day for the month end.</div>` : ''}
      </div>

      <div class="tile-grid" style="margin-top:16px">
        <div class="tile"><div class="k">Saved with coupons</div><div class="v">₹${S.orders.length * 27 + 46}</div><div class="n green">This month</div></div>
        <div class="tile"><div class="k">Avg per order</div><div class="v">${rupee(spentMonth() / S.orders.length)}</div><div class="n muted">${S.orders.length} orders</div></div>
      </div>

      <div class="row between" style="padding-right:16px"><div class="section-title">Recent spends</div><button class="small bold" style="color:var(--orange)" onclick="spendSheet()">+ Add spend</button></div>
      <div class="card" style="margin:0 16px;padding:4px 14px">
        ${recent.map(o => `<div class="order-row"><img src="${IMG(o.img)}" alt=""><div style="flex:1;min-width:0"><div class="bold small" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${o.rest}</div><div class="xs muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${o.item}</div></div>
          <div style="text-align:right"><div class="bold small">${rupee(o.amt)}</div><div class="xs muted">${o.day === TODAY ? 'Today' : o.day + ' Dec'}</div></div></div>`).join('')}
      </div>
      <div style="height:20px"></div>
    </div>
    ${cartBar()}
    ${bottomNav()}`;
  },
  mount() { if (S.budget.setup) setTop('#FF5200', true); }
};
const SPEND_CATS = [['Canteen', 'samosa'], ['Chai & snacks', 'coffee'], ['Mess extra', 'thali'], ['Eating out', 'pizza']];
let spendDraft = { amt: 40, cat: 'Canteen' };
function spendSheet() {
  openSheet(`<h3>Add a spend</h3><div class="muted small">For food you paid for outside Swiggy</div>
    <div class="amount-display" style="margin:18px 0 6px;font-size:40px">₹<input id="spAmt" type="number" inputmode="numeric" value="${spendDraft.amt}" oninput="spendDraft.amt=+this.value||0" style="width:120px;border:0;outline:0;font-weight:800;font-size:40px;text-align:left"></div>
    <div class="presets">${[20, 40, 60, 100].map(v => `<button class="${spendDraft.amt === v ? 'on' : ''}" onclick="spendDraft.amt=${v};spendSheet()">${rupee(v)}</button>`).join('')}</div>
    <div class="bold" style="margin:18px 0 10px">What was it?</div>
    <div class="opt-grid">${SPEND_CATS.map(([c]) => `<button class="opt ${spendDraft.cat === c ? 'on' : ''}" onclick="spendDraft.cat='${c}';spendSheet()">${c}</button>`).join('')}</div>
    <button class="cta" style="margin-top:18px" onclick="saveSpend()">Add to today</button>`);
}
function saveSpend() {
  const amt = Math.round(spendDraft.amt); if (!amt) return toast('Enter an amount');
  const cat = SPEND_CATS.find(c => c[0] === spendDraft.cat);
  S.orders.push({ day: TODAY, rest: cat[0], item: 'Added by you · paid by UPI/cash', amt, img: cat[1], manual: true });
  closeSheet(); rerender();
  toast(`${rupee(amt)} added · ${todayLeft() >= 0 ? rupee(todayLeft()) + ' left for today' : rupee(-todayLeft()) + ' over today'}`);
}
// Craving groups and the label shown on the chips.
const CRAVINGS = [['biryani', 'Biryani'], ['north', 'Thali'], ['chinese', 'Noodles'], ['momo', 'Momos'], ['roll', 'Rolls'],
  ['burger', 'Burgers'], ['pizza', 'Pizza'], ['south', 'Dosa'], ['snack', 'Chaat'], ['dessert', 'Dessert'], ['cafe', 'Coffee']];
// What you can afford today decides what the app suggests. Each craving appears only
// if at least one dish in it fits, and the list rotates a little each time you open it.
function affordable(cap) {
  const cheapest = {};
  ALL_DISHES.filter(d => !S.vegOnly || d.veg).forEach(d => { const q = quote(d); if (!(d.t in cheapest) || q < cheapest[d.t]) cheapest[d.t] = q; });
  return CRAVINGS.filter(([t]) => cheapest[t] <= cap).map(([t, label]) => ({ t, label, from: cheapest[t] }));
}
function budgetCap() {
  const left = S.budget.setup ? Math.max(0, todayLeft()) : 120;
  return Math.max(80, Math.round(left / 10) * 10);
}
function quickAsks() {
  const cap = budgetCap(), list = affordable(cap);
  const n = list.length, start = n ? (S.askN || 0) % n : 0;
  const rot = list.slice(start).concat(list.slice(0, start));
  const asks = rot.slice(0, 3).map(c => `${c.label} under ₹${cap}`);
  asks.push(`Plan my day under ₹${cap}`);
  asks.push('Order with roommates');
  return asks;
}
function budgetSettings() {
  openSheet(`<h3>Budget settings</h3>
    <div class="acc-row" style="padding:14px 0"><div style="flex:1"><div class="at">Monthly budget</div><div class="as">${rupee(S.budget.monthly)} · money comes in on the ${S.budget.payday}</div></div><button class="bold" style="color:var(--orange)" onclick="closeSheet();Object.assign(OB,{monthly:S.budget.monthly});go('bbSetup',{step:1})">EDIT</button></div>
    <div class="acc-row" style="padding:14px 0"><div style="flex:1"><div class="at">Meal reminders</div><div class="as">${S.budget.meals.join(', ')}</div></div><button onclick="S.budget.nudges=!S.budget.nudges;budgetSettings()"><span class="switch ${S.budget.nudges ? 'on' : ''}" style="width:40px;height:22px;display:block"></span></button></div>
    <div class="acc-row" style="padding:14px 0"><div style="flex:1"><div class="at">Track from Swiggy orders</div><div class="as">Food, Instamart and Dineout</div></div><button onclick="S.budget.consent=!S.budget.consent;budgetSettings()"><span class="switch ${S.budget.consent ? 'on' : ''}" style="width:40px;height:22px;display:block"></span></button></div>
    <div class="acc-row" style="padding:14px 0;border:0"><div style="flex:1"><div class="at red">Turn off Budget Buddy</div><div class="as">Your order history stays as it is</div></div><button class="bold red" onclick="S.budget.setup=false;closeSheet();tab('home');toast('Budget Buddy turned off')">OFF</button></div>`);
}

/* ============================================================
   ASK (chat)
   ============================================================ */
SCREENS.chat = {
  html() {
    return `<div class="topbar shadow"><button class="back" onclick="back()">${I.back()}</button>
      <div style="flex:1"><h1 style="font-size:17px">Budget Buddy</h1><div class="xs muted semi">${S.budget.setup ? rupee(Math.max(0, todayLeft())) + ' left for today' : 'Meals that fit your budget'}</div></div></div>
      <div class="chat" id="chat"></div>
      <div class="chat-sugg">${quickAsks().map(q => `<button onclick="ask('${q}')">${q}</button>`).join('')}</div>
      ${cartBar()}
      <form class="chat-input" onsubmit="event.preventDefault();const v=this.q.value.trim();if(v){ask(v);this.q.value=''}">
        <div class="ask-input"><input name="q" placeholder="What do you feel like eating?" autocomplete="off"><button class="send" type="submit">${I.send(18)}</button></div></form>`;
  },
  mount(el, p) {
    const c = el.querySelector('#chat');
    if (!S.chat.length) {
      S.chat.push({ me: false, html: S.budget.setup ? `Hi Rahul! You have <b>${rupee(Math.max(0, todayLeft()))}</b> for today and ${rupee(monthLeft())} for the rest of ${MONTH_NAME}. What are you in the mood for?` : 'Tell me your budget and what you feel like eating, for example "dinner under ₹120".' });
    }
    S.chat.forEach(m => c.insertAdjacentHTML('beforeend', m.me ? `<div class="msg me">${m.html}</div>` : (m.raw || `<div class="msg bot">${m.html}</div>`)));
    c.scrollTop = c.scrollHeight;
    if (p.q) { const q = p.q; p.q = null; setTimeout(() => ask(q), 350); }
  }
};

function ask(text) {
  const c = document.getElementById('chat'); if (!c) return;
  S.chat.push({ me: true, html: text });
  c.insertAdjacentHTML('beforeend', `<div class="msg me">${text}</div>`);
  const typing = document.createElement('div'); typing.className = 'msg bot'; typing.innerHTML = '<span class="typing" style="padding:0"><i></i><i></i><i></i></span>';
  c.appendChild(typing); c.scrollTop = c.scrollHeight;
  setTimeout(() => {
    typing.remove();
    const raw = answer(text);
    S.chat.push({ me: false, raw });
    c.insertAdjacentHTML('beforeend', raw); c.scrollTop = c.scrollHeight;
  }, 900);
}

// ---- bigger budgets: combos from one restaurant, and a whole-day plan ----
// One dish tops out near ₹420, so from about ₹250 up we also build combos (main + sides,
// dessert or a drink) from a single restaurant, as many items as the budget allows.
function comboOptions(cap) {
  const maxSize = cap < 300 ? 2 : cap < 650 ? 3 : cap < 1200 ? 4 : 5, out = [];
  RESTAURANTS.forEach(r => {
    const items = r.menu.flatMap(c => c.items).filter(d => !S.vegOnly || d.veg).map(d => ({ ...d, rest: r }));
    const isMain = d => !['side', 'dessert', 'cafe', 'snack'].includes(d.t), n = items.length;
    for (let mask = 1; mask < (1 << n); mask++) {
      const sel = []; for (let i = 0; i < n; i++) if (mask & (1 << i)) sel.push(items[i]);
      if (sel.length < 2 || sel.length > maxSize || !sel.some(isMain)) continue;
      const pay = bill(sel.map(d => ({ price: d.price, qty: 1 })), r.km).toPay;
      if (pay > cap) continue;   // the score below already prefers combos close to the budget
      const mains = sel.filter(isMain), dupes = mains.length - new Set(mains.map(d => d.t)).size;
      const score = sel.reduce((a, d) => a + d.rating, 0) / sel.length * 30 - (cap - pay) * 0.6 - (cap < 1000 ? dupes * 30 : 0) - r.mins * 0.4;
      out.push({ r, sel, pay, score });
    }
  });
  return out.sort((a, b) => b.score - a.score);
}
function comboCard(c) {
  const ids = c.sel.map(d => d.id).join(',');
  return `<div class="pick"><img src="${IMG(c.sel[0].img)}" alt="" onclick="go('rest',{id:'${c.r.id}'})"><div style="flex:1;min-width:0">
    <div class="pn">${c.sel.map(d => d.name.replace(/ \(.*\)/, '')).join(' + ')}</div>
    <div class="pr">${c.r.name} · ★ ${c.r.rating} · ${c.r.eta}</div>
    <div class="pp"><b>${rupee(c.pay)}</b><span class="xs muted">${c.sel.length} items · all fees in</span></div>
    <div class="pa" style="flex-wrap:wrap;gap:8px">${budgetTag(c.pay)}<button class="add-btn" style="padding:6px 14px;white-space:nowrap" onclick="'${ids}'.split(',').forEach(id=>addToCart(id,true));this.textContent='ADDED';this.classList.add('done');rerenderCartBarInChat()">ADD ALL</button></div></div></div>`;
}
// Splits the day's money over breakfast, lunch and dinner. What a meal leaves unspent rolls over.
function dayPlan(cap) {
  const slots = [['Breakfast', 0.2, ['south', 'cafe', 'snack', 'roll', 'dessert']], ['Lunch', 0.5, ['biryani', 'north', 'chinese', 'burger', 'roll', 'south', 'momo']],
    ['Dinner', 1, ['biryani', 'north', 'chinese', 'burger', 'pizza', 'momo', 'roll', 'south']]];
  const n = S.askN || 0, usedRest = {}, usedDish = {};
  let remaining = cap, total = 0, html = `<div class="msg bot">Here is a day under <b>${rupee(cap)}</b>. Whatever a meal does not use rolls over to the next one.</div>`;
  slots.forEach(([name, share, tags]) => {
    const budget = Math.floor(remaining * share), sc = x => x.d.rating * 40 - Math.abs(budget - x.pay) * 0.45 - x.d.rest.mins * 0.4;
    let c = ALL_DISHES.filter(d => tags.includes(d.t) && (!S.vegOnly || d.veg) && !usedDish[d.id]).map(d => ({ d, pay: quote(d) })).filter(x => x.pay <= budget).sort((a, b) => sc(b) - sc(a));
    c = c.filter(x => !usedRest[x.d.rest.id]).concat(c.filter(x => usedRest[x.d.rest.id]));
    const x = c.length ? c[n % Math.min(c.length, 4)] : null;
    html += `<div class="xs semi" style="padding:10px 4px 2px">${name.toUpperCase()} · up to ${rupee(budget)}</div>`;
    if (!x) { html += `<div class="msg bot">Nothing fits ${rupee(budget)}. Skip it or eat in the mess; the money rolls over.</div>`; return; }
    usedRest[x.d.rest.id] = 1; usedDish[x.d.id] = 1; remaining -= x.pay; total += x.pay;
    html += pickCard(x.d, x.pay);
  });
  S.askN = n + 1;
  return html + `<div class="msg bot">Planned <b>${rupee(total)}</b> of ${rupee(cap)}.</div>`;
}

function answer(text) {
  const t = text.toLowerCase();
  const m = t.match(/(?:₹|rs\.?\s?|under\s|below\s)(\d{2,4})/);
  const max = m ? +m[1] : null;
  const left = todayLeft();

  if (/roommate|friends|group|split/.test(t)) {
    return `<div class="msg bot">Group orders split the fees, so each person pays less. Here's a Mini Thali order for 4 from Bikanervala:</div>
      <div class="pick" onclick="groupSheet()"><img src="${IMG('thali')}" alt=""><div style="flex:1"><div class="pn">4 x Mini Thali</div><div class="pr">Bikanervala · ★ 4.3 · 25-30 mins</div>
      <div class="pp"><b>${rupee(groupShare())}</b><span class="xs muted">per person, fees split</span></div><div class="pc">You save ${rupee(Math.max(0, quote(dishById(GROUP_DISH)) - groupShare()))} vs ordering alone</div>
      <div class="pa">${budgetTag(groupShare())}<button class="add-btn" style="padding:6px 14px">INVITE</button></div></div></div>`;
  }
  if (/how much|left|budget|status/.test(t) && !max) {
    return `<div class="msg bot">You have <b>${rupee(Math.max(0, left))}</b> left today and <b>${rupee(monthLeft())}</b> for ${DAYS_LEFT} days. If you skip ordering today, tomorrow's budget goes up to ${rupee(tomorrowAllowance(0) + 0)}.</div>`;
  }
  if (/plan|whole day|full day|all day/.test(t)) return dayPlan(max || Math.max(left, 99));
  if (/month end|save|broke|tight/.test(t)) {
    return `<div class="msg bot">Month-end mode switches you to meals under ₹150 and cheap Instamart stock-ups.</div><button class="pick" style="width:100%;text-align:left" onclick="go('monthEnd')"><img src="${IMG('maggi')}" alt=""><div><div class="pn">Open Month-end mode</div><div class="pr">Meals under ₹100 · Instamart · Group orders</div></div></button>`;
  }

  let pool = ALL_DISHES.filter(d => !S.vegOnly || d.veg);
  const words = { spicy: /spic|chilli|masala|tikka|schezwan|mysore|chole/, veg: null, sweet: /cake|ice cream|sweet/, late: null };
  let reason = '';
  if (/veg\b|vegetarian/.test(t) && !/non.?veg/.test(t)) pool = pool.filter(d => d.veg);
  if (/non.?veg|chicken|egg/.test(t)) pool = pool.filter(d => !d.veg);
  if (/spicy|spice/.test(t)) pool = pool.filter(d => words.spicy.test((d.name + d.desc).toLowerCase()));
  
  if (/late|night|snack|midnight/.test(t)) { pool = pool.filter(d => d.rest.late || d.price <= 99); reason = 'open late near you'; }
  const tagWords = [['biryani', /biryani/], ['north', /thali|curry/], ['chinese', /noodle|fried rice/], ['momo', /momo/], ['roll', /\broll|wrap/], ['burger', /burger/],
    ['pizza', /pizza/], ['south', /dosa/], ['snack', /chaat|snack/], ['dessert', /sweet|dessert|treat|cake|brownie/], ['cafe', /coffee/]];
  const wantTag = (tagWords.find(([, re]) => re.test(t)) || [])[0];
  if (/filling/.test(t)) pool = pool.filter(d => ['biryani', 'north', 'chinese', 'burger', 'roll', 'south'].includes(d.t));
  if (wantTag) pool = pool.filter(d => d.t === wantTag);
  const dishWords = ['biryani', 'thali', 'momo', 'roll', 'dosa', 'pizza', 'burger', 'noodle', 'maggi', 'pav bhaji', 'sandwich', 'fried rice'];
  const dw = wantTag ? null : dishWords.find(w => t.includes(w));
  if (dw) pool = pool.filter(d => (d.name + d.rest.cuisines).toLowerCase().includes(dw));
  const cap = max || Math.max(left, 99);
  let fits = pool.map(d => ({ d, pay: quote(d) })).filter(x => x.pay <= cap);
  // Dishes that use a good share of what you have rank higher, so ₹220 shows proper meals
  // and ₹95 shows the best cheap ones. A meal ask ("dinner") ignores sides and sweets.
  const mealAsk = /dinner|lunch|meal|filling|hungry/.test(t) && !wantTag;
  if (mealAsk) fits = fits.filter(x => !['snack', 'dessert', 'cafe', 'side'].includes(x.d.t));
  fits = fits.filter(x => x.d.t !== 'side' || wantTag);
  // From ₹150 up, prefer dishes that use at least 45% of the budget so ₹300 does not show a ₹70 snack.
  if (cap >= 150) { const sub = fits.filter(x => x.pay >= cap * 0.45); if (sub.length >= 3) fits = sub; }
  const askIdx = S.askN || 0;
  const tl = todayLeft(), score = x => x.d.rating * 40 - Math.abs(cap - x.pay) * 0.45 - x.d.rest.mins * 0.4 + (S.budget.setup && x.pay <= tl ? 100 : 0);
  fits.sort((a, b) => score(b) - score(a));
  // Spread the picks: best dish of each craving group first, one per restaurant,
  // and shift the starting point every ask so repeat questions show new options.
  const byTag = {}, groups = [];
  fits.forEach(x => { (byTag[x.d.t] = byTag[x.d.t] || []).push(x); });
  // within a craving group, later asks show the next-best outlet instead of the same dish
  Object.values(byTag).forEach(arr => groups.push(arr[(S.askN || 0) % arr.length]));
  groups.sort((a, b) => score(b) - score(a));
  const shift = groups.length ? ((S.askN || 0) * 3) % groups.length : 0;
  const ordered = groups.slice(shift).concat(groups.slice(0, shift)), usedRest = {};
  const picked = [];
  ordered.concat(fits).forEach(x => { if (picked.length < 3 && !picked.includes(x) && !usedRest[x.d.rest.id]) { picked.push(x); usedRest[x.d.rest.id] = 1; } });
  fits.forEach(x => { if (picked.length < 3 && !picked.includes(x)) picked.push(x); });
  S.askN = (S.askN || 0) + 1;
  fits = picked;
  // From about ₹250 the first cards are combos built to use the budget.
  let combos = [];
  const nCombo = (wantTag || dw) ? 0 : cap >= 500 ? 3 : cap >= 350 ? 2 : cap >= 250 ? 1 : 0;
  if (nCombo) {
    const seenR = {}, all = comboOptions(cap).filter(c => !seenR[c.r.id] && (seenR[c.r.id] = 1));
    for (let i = 0; i < Math.min(nCombo, all.length); i++) combos.push(all[(askIdx * nCombo + i) % all.length]);
    fits = fits.slice(0, Math.max(0, 3 - combos.length));
  }

  let html = '';
  if (!fits.length && !combos.length) {
    const cheapest = pool.map(d => ({ d, pay: quote(d) })).sort((a, b) => a.pay - b.pay)[0];
    html = `<div class="msg bot">Nothing ${dw ? dw + ' ' : ''}under ${rupee(cap)} right now. The closest is ${cheapest ? `<b>${cheapest.d.name}</b> at ${rupee(cheapest.pay)}` : 'a bit higher'}.</div>`;
    if (cheapest) html += pickCard(cheapest.d, cheapest.pay);
    return html;
  }
  const nOpt = fits.length + combos.length;
  html += `<div class="msg bot">${nOpt} option${nOpt > 1 ? 's' : ''} under ${rupee(cap)}${reason ? ', ' + reason : ''}${cap >= 900 && combos.length ? '. That is more than one person eats, so these are group-size orders' : ''}. Prices include the ${COUPON.code} coupon and all fees.</div>`;
  html += combos.map(comboCard).join('') + fits.map(x => pickCard(x.d, x.pay)).join('');
  // cheaper swap suggestion when user named a dish that has a pricier variant
  if (dw) {
    const pricey = ALL_DISHES.find(d => SWAPS[d.id] && d.name.toLowerCase().includes(dw) && quote(d) > cap);
    if (pricey) {
      const alt = dishById(SWAPS[pricey.id]);
      html += `<div class="swap"><img src="${IMG(alt.img)}" alt=""><div style="flex:1"><div class="small bold">Same taste, ${rupee(quote(pricey) - quote(alt))} less</div><div class="xs muted">${alt.name} instead of ${pricey.name}</div></div></div>`;
    }
  }
  return html;
}
function pickCard(d, pay) {
  return `<div class="pick"><img src="${IMG(d.img)}" alt="" onclick="go('rest',{id:'${d.rest.id}'})"><div style="flex:1;min-width:0">
    <div class="row gap6"><span class="${d.veg ? 'veg' : 'nonveg'}"></span><div class="pn">${d.name}</div></div>
    <div class="pr">${d.rest.name} · ★ ${d.rating} · ${d.rest.eta}</div>
    <div class="pp"><b>${rupee(pay)}</b>${pay < fullQuote(d) ? `<span class="strike xs">${rupee(fullQuote(d))}</span>` : ''}</div>
    <div class="pc">${d.price >= 99 ? COUPON.code + ' applied · fees included' : 'Delivery and convenience fees included'}</div>
    <div class="pa">${budgetTag(pay)}<button class="add-btn" style="padding:6px 16px" onclick="addToCart('${d.id}');this.textContent='ADDED';this.classList.add('done');rerenderCartBarInChat()">ADD</button></div></div></div>`;
}
function rerenderCartBarInChat() {
  const scr = app.querySelector('.screen'); const old = scr.querySelector('.cart-bar');
  const html = cartBar(); if (old) old.outerHTML = html; else scr.querySelector('.chat-input').insertAdjacentHTML('beforebegin', html);
  placeToast();
}
const GROUP_DISH = 'd30';   // Bikanervala Mini Thali
function groupBill() {
  // Group offer: 25% off up to ₹200. One delivery, convenience and platform fee, shared by four.
  const price = dishById(GROUP_DISH).price, itemTotal = price * 4;
  const discount = Math.min(200, Math.round(itemTotal * 0.25));
  const delivery = DELIVERY_FEE, convenience = CONVENIENCE_FEE, platform = PLATFORM_FEE, gst = Math.round((itemTotal - discount) * 0.05);
  return { itemTotal, discount, delivery, convenience, platform, gst, toPay: itemTotal - discount + delivery + convenience + platform + gst };
}
function groupShare() { return Math.round(groupBill().toPay / 4); }
function groupSheet() {
  const b = groupBill();
  openSheet(`<h3>Group order · ${locLabel()}</h3><div class="muted small">Everyone pays their own share by UPI</div>
    <div class="row gap12" style="margin:18px 0"><div class="avatars"><span style="background:#FF5200">R</span><span style="background:#2B6CE5">A</span><span style="background:#1BA672">S</span><span style="background:#8E44AD">K</span></div><div class="small semi">You, Aman, Sahil and Karan</div></div>
    <div class="blk" style="margin:0;border:1px solid var(--line)">
      <div class="bill-row"><span>4 x Mini Thali</span><span>${rupee(b.itemTotal)}</span></div>
      <div class="bill-row"><span>Group offer</span><span class="green">−${rupee(b.discount)}</span></div>
      <div class="bill-row"><span>Delivery and convenience fees</span><span>${rupee(b.delivery + b.convenience)}</span></div>
      <div class="bill-row"><span>Platform fee and taxes</span><span>${rupee(b.platform + b.gst)}</span></div>
      <div class="bill-row total"><span>Your share</span><span>${rupee(Math.round(b.toPay / 4))}</span></div></div>
    <button class="cta" style="margin-top:18px" onclick="closeSheet();toast('Invite sent to ${locLabel()} group')">Send invite on WhatsApp</button>`);
}

/* ============================================================
   MONTH-END MODE
   ============================================================ */
SCREENS.monthEnd = {
  html() {
    const under = ALL_DISHES.filter(d => quote(d) <= 150 && !['side', 'cafe', 'dessert', 'snack'].includes(d.t)).sort((a, b) => quote(a) - quote(b));
    const kit = INSTAMART.slice(0, 3), kitTotal = kit.reduce((s, p) => s + p.price, 0);
    return `<div class="topbar shadow"><button class="back" onclick="back()">${I.back()}</button><h1>Month-end mode</h1></div>
    <div class="scroll">
      <div class="me-banner"><div class="t1">${rupee(monthLeft())} for ${DAYS_LEFT} days</div><div class="t2">That's ${rupee(monthLeft() / DAYS_LEFT)} a day. These picks keep you fed without going over.</div></div>
      <div class="section-title">Meals under ₹150</div>
      <div class="hscroll">${under.slice(0, 8).map(d => `<button style="flex:none;width:140px;text-align:left" onclick="go('rest',{id:'${d.rest.id}'})">
        <div class="rimg" style="width:140px;height:120px"><img src="${IMG(d.img)}" alt=""><div class="offer">${rupee(quote(d))} <small>TO PAY</small></div></div>
        <div class="bold small" style="margin-top:8px">${d.name}</div><div class="xs muted">${d.rest.name}</div></button>`).join('')}</div>
      <div class="section-title">Instamart stock-up · ${rupee(kitTotal)}</div>
      <div class="section-sub">Covers 3 late-night snacks · delivered in 9 mins</div>
      <div class="im-grid">${kit.map(imItem).join('')}</div>
      <div style="padding:14px 16px 0"><button class="cta ghost" style="height:48px" onclick="${kit.map(p => `S.im['${p.id}']=S.im['${p.id}']||1;`).join('')}rerender();toast('3 items added to Instamart cart')">Add all 3 for ${rupee(kitTotal)}</button></div>
      <div class="group-card" onclick="groupSheet()"><div class="avatars"><span style="background:#FF5200">R</span><span style="background:#2B6CE5">A</span><span style="background:#1BA672">S</span></div>
        <div style="flex:1"><div class="bold">Order with roommates</div><div class="xs muted">Split fees and pay ${rupee(groupShare())} for a thali</div></div>${I.right(18)}</div>
    </div>${imBar()}`;
  }
};

/* ============================================================
   REORDER + ACCOUNT
   ============================================================ */
SCREENS.reorder = {
  html() {
    const list = S.orders.filter(o => !o.manual).sort((a, b) => b.day - a.day);
    return `<div class="topbar shadow"><h1>Reorder</h1></div>
    <div class="scroll" style="background:var(--bg)">
      ${list.map(o => { const r = RESTAURANTS.find(x => x.name === o.rest); const best = r && r.menu[0].items.find(i => i.best); return `<div class="blk">
        <div class="row gap12"><img src="${IMG(o.img)}" style="width:52px;height:52px;border-radius:12px;object-fit:cover" alt=""><div style="flex:1;min-width:0"><div class="bold">${o.rest}</div><div class="xs muted">${o.day === TODAY ? 'Today' : o.day + ' ' + MONTH_NAME} · ${rupee(o.amt)}</div></div><span class="pill green">Delivered</span></div>
        <div class="small muted" style="margin-top:10px;border-top:1px dashed var(--line);padding-top:10px">${o.item}</div>
        ${best ? `<div class="row between" style="margin-top:12px">${budgetTag(quote(best))}<button class="add-btn" style="padding:6px 14px;font-size:13px" onclick="addToCart('${best.id}');go('cart')">REORDER</button></div>` : ''}
      </div>`; }).join('')}
      <div style="height:16px"></div>
    </div>${cartBar()}${bottomNav()}`;
  }
};
SCREENS.account = {
  html() {
    return `<div class="scroll">
      <div class="acc-head"><div class="row between"><div><div class="nm">Rahul</div><div class="muted small" style="margin-top:4px">+91 98xxx xxx21 · Student</div></div><span class="avatar" style="background:var(--orange);color:#fff;width:52px;height:52px;font-size:20px">R</span></div></div>
      <div class="sr-card"><div class="row between"><div><div class="xs bold" style="opacity:.9;letter-spacing:1px">STUDENT REWARDS</div><div style="font-size:20px;font-weight:800;margin-top:4px">Verified student</div></div>${I.shield(28)}</div>
        <div class="small" style="margin-top:10px;opacity:.95">${streakDays() * 20 + 140} points · Flat ₹200 off on large orders · One Lite at student price</div></div>
      ${[['wallet', 'Budget Buddy', S.budget.setup ? rupee(S.budget.monthly) + ' a month' : 'Not set up', "S.budget.setup?tab('budget'):go('bbIntro')"], ['reorder', 'My orders', S.orders.length + ' this month', "tab('reorder')"], ['pin', 'Addresses', 'Hostel Block C', "toast('Addresses')"], ['tag', 'Coupons', COUPON.code + ' and 3 more', "toast('Coupons')"], ['gift', 'Swiggy One Lite', 'Membership offers', "toast('Swiggy One Lite')"], ['settings', 'Settings', 'Notifications, privacy', "toast('Settings')"]]
        .map(([ic, t, s, fn]) => `<button class="acc-row" style="width:100%;text-align:left" onclick="${fn}"><span class="ai">${I[ic](18)}</span><div style="flex:1"><div class="at">${t}</div><div class="as">${s}</div></div>${I.right(18)}</button>`).join('')}
      <button class="logout" onclick="location.reload()">LOG OUT</button>
      <div class="xs muted" style="text-align:center;margin-top:10px">App version 4.92.1</div>
    </div>${bottomNav()}`;
  }
};

// ---------- boot ----------
applyLocation(LOCATIONS[0]);
render('fade');
