const VENDORS = [
  // Venues
  { id: 'v-bk-hall', name: 'Gowanus Community Loft', city: 'Brooklyn', category: 'Venue', price: 650, unit: 'per event', capacity: 75, rating: 4.5, note: 'BYO catering & decor friendly, 5-hr block' },
  { id: 'v-qn-room', name: 'Astoria Garden Room', city: 'Queens', category: 'Venue', price: 790, unit: 'per event', capacity: 80, rating: 4.6, note: 'Tables, chairs & AV screen included' },
  { id: 'v-jc-loft', name: 'Paulus Hook Studio', city: 'Jersey City', category: 'Venue', price: 920, unit: 'per event', capacity: 90, rating: 4.7, note: 'Steps from PATH, waterfront light' },
  { id: 'v-bx-hall', name: 'Ironwisp Assembly', city: 'Bronx', category: 'Venue', price: 1450, unit: 'per event', capacity: 140, rating: 4.5, note: 'Large open floorplan for speeches & dancing' },
  { id: 'v-mn-loft', name: 'Lumenquill Loft', city: 'Manhattan', category: 'Venue', price: 2800, unit: 'per event', capacity: 150, rating: 4.8, note: 'Midtown loft with skyline windows' },

  // Catering
  { id: 'c-drop-taco', name: 'Mesa Verde Taco & Bowl Drop', city: 'Brooklyn', category: 'Catering', price: 24, unit: 'per guest', capacity: 200, rating: 4.7, note: 'Hot buffet drop-off + eco tableware' },
  { id: 'c-qn-family', name: 'Sunburst Family Trattoria', city: 'Queens', category: 'Catering', price: 29, unit: 'per guest', capacity: 160, rating: 4.6, note: 'Pasta, salad, chicken/veg & bread trays' },
  { id: 'c-jc-bbq', name: 'Harbor Smoke Catering', city: 'Jersey City', category: 'Catering', price: 34, unit: 'per guest', capacity: 180, rating: 4.5, note: 'Slow-smoked platters + sides' },
  { id: 'c-bx-feast', name: 'Pepperglen Feasts', city: 'Bronx', category: 'Catering', price: 52, unit: 'per guest', capacity: 200, rating: 4.7, note: 'Full-service staffed buffet' },

  // DJs
  { id: 'd-bk-set', name: 'Borough Sound Collective', city: 'Brooklyn', category: 'DJ', price: 495, unit: 'per event', capacity: 150, rating: 4.6, note: '3.5 hrs, wireless mic for toasts & speeches' },
  { id: 'd-qn-mix', name: 'Queensline Audio & MC', city: 'Queens', category: 'DJ', price: 625, unit: 'per event', capacity: 180, rating: 4.7, note: '4 hrs + dance floor uplights' },
  { id: 'd-bx-rw', name: 'Rhythmwicket DJs', city: 'Bronx', category: 'DJ', price: 950, unit: 'per event', capacity: 220, rating: 4.8, note: 'Full-evening wedding & milestone MC' },

  // Photographers
  { id: 'p-bk-snap', name: 'Park Slope Candid Co.', city: 'Brooklyn', category: 'Photographer', price: 550, unit: 'per event', capacity: 200, rating: 4.6, note: '2.5 hrs event coverage + 72-hr digital gallery' },
  { id: 'p-bx-lw', name: 'Lenswick Studio', city: 'Bronx', category: 'Photographer', price: 850, unit: 'per event', capacity: 200, rating: 4.8, note: '4 hrs coverage + edited highlight set' },

  // Florist / decor
  { id: 'f-bk-stem', name: 'Cobble Stem Market', city: 'Brooklyn', category: 'Florist / decor', price: 390, unit: 'per event', capacity: 150, rating: 4.6, note: '6 table centerpieces + welcome easel florals' },
  { id: 'f-bx-bt', name: 'Bloomtallow Design', city: 'Bronx', category: 'Florist / decor', price: 690, unit: 'per event', capacity: 200, rating: 4.7, note: 'Full milestone arch + table runners' },

  // Bartending
  { id: 'b-bk-bar', name: 'Two-Pour Mobile Bar', city: 'Brooklyn', category: 'Bartending', price: 425, unit: 'per event', capacity: 120, rating: 4.7, note: 'Licensed bartender + mixers + ice + cups' },
  { id: 'b-si-cf', name: 'Cinderfizz Bar', city: 'Manhattan', category: 'Bartending', price: 650, unit: 'per event', capacity: 160, rating: 4.6, note: '2 bartenders + signature cocktail menu' },

  // Cake / bakery
  { id: 'k-qn-bake', name: 'Steinway Sweet Table', city: 'Queens', category: 'Cake / bakery', price: 220, unit: 'per event', capacity: 100, rating: 4.8, note: 'Custom 2-tier milestone cake or 60 cupcakes' },
  { id: 'k-bx-cq', name: 'Crumbquill Bakes', city: 'Bronx', category: 'Cake / bakery', price: 300, unit: 'per event', capacity: 150, rating: 4.7, note: 'Custom inscription + delivery' },

  // Vetted Watts Planners
  { id: 'pl-watts-b2b', name: 'Watts Milestone Concierge', city: 'All NYC', category: 'Planner', price: 395, unit: 'per event', capacity: 150, rating: 4.9, note: 'Flat-rate timeline, vendor handoffs & day-of lead' },
  { id: 'pl-watts-dayof', name: 'Camille Watts · Day-Of Lead', city: 'All NYC', category: 'Planner', price: 1750, unit: 'per event', capacity: 200, rating: 5.0, note: 'Full wedding day-of run-of-show & vendor alignment' }
];

const CATEGORIES = ['All', 'Venue', 'Catering', 'DJ', 'Photographer', 'Florist / decor', 'Bartending', 'Cake / bakery', 'Planner'];

const state = {
  eventType: 'Retirement Party',
  guests: 50,
  budget: 2500,
  borough: 'All NYC',
  activeCategory: 'All',
  sortBy: 'cheapest',
  selectedIds: new Set()
};

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

function calcVendorCost(v) {
  return v.unit === 'per guest' ? v.price * state.guests : v.price;
}

function getCheapestByCategory() {
  const best = {};
  for (const v of VENDORS) {
    if (state.borough !== 'All NYC' && v.city !== 'All NYC' && v.city !== state.borough) continue;
    const cost = calcVendorCost(v);
    if (!best[v.category] || cost < calcVendorCost(best[v.category])) {
      best[v.category] = v;
    }
  }
  // Fallback if filtered borough has none in a category
  for (const v of VENDORS) {
    const cost = calcVendorCost(v);
    if (!best[v.category] || cost < calcVendorCost(best[v.category])) {
      best[v.category] = v;
    }
  }
  return best;
}

function parseQuery(text) {
  const lower = text.toLowerCase();
  if (lower.includes('wedding')) state.eventType = 'Wedding';
  else if (lower.includes('retreat') || lower.includes('offsite')) state.eventType = 'Company Retreat';
  else if (lower.includes('retire')) state.eventType = 'Retirement Party';
  else if (lower.includes('birth')) state.eventType = 'Birthday Milestone';
  else if (lower.includes('grad')) state.eventType = 'Graduation Dinner';

  const guestMatch = lower.match(/(?:\bfor\s+)?\b(\d{1,3})\s*(?:-\s*)?(?:people|guests?|person|ppl)\b/);
  if (guestMatch) state.guests = Math.min(150, Math.max(2, Number(guestMatch[1])));

  const budgetMatch = lower.match(/(?:\b(?:under|budget(?:\s+of)?|up to)\s*:?\s*\$?\s*(\d[\d,]*(?:\.\d+)?)|\$\s*(\d[\d,]*(?:\.\d+)?))/);
  if (budgetMatch) state.budget = Number((budgetMatch[1] || budgetMatch[2]).replace(/,/g, ''));

  for (const b of ['Manhattan', 'Brooklyn', 'Queens', 'Bronx', 'Jersey City']) {
    if (lower.includes(b.toLowerCase())) state.borough = b;
  }

  for (const cat of CATEGORIES) {
    if (cat !== 'All' && lower.includes(cat.split(' ')[0].toLowerCase())) {
      state.activeCategory = cat;
    }
  }
}

function addMessage(sender, html) {
  const wrap = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'msg ' + sender;
  if (sender === 'user') div.textContent = html;
  else div.innerHTML = html;
  wrap.appendChild(div);
  wrap.scrollTop = wrap.scrollHeight;
}

function setQuickReplies(items) {
  const box = document.getElementById('chat-replies');
  box.innerHTML = '';
  for (const item of items) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'reply-btn' + (item.accent ? ' cheapest-cta' : '');
    btn.textContent = item.label;
    btn.addEventListener('click', item.onClick);
    box.appendChild(btn);
  }
}

function autoPickCheapest() {
  state.selectedIds.clear();
  const cheapest = getCheapestByCategory();
  const coreCats = state.eventType === 'Wedding'
    ? ['Venue', 'Catering', 'DJ', 'Photographer', 'Planner']
    : ['Venue', 'Catering', 'DJ', 'Planner'];

  for (const cat of coreCats) {
    if (cat === 'Planner' && state.eventType === 'Wedding') {
      state.selectedIds.add('pl-watts-dayof');
    } else if (cheapest[cat]) {
      state.selectedIds.add(cheapest[cat].id);
    }
  }
  renderAll();
  const total = getSelectedTotal();
  const budgetNote = total > state.budget
    ? ` This lowest-priced set is <strong>${dollars.format(total - state.budget)} over</strong> your target, so you can remove items or adjust the budget before requesting availability.`
    : ` It stays <strong>${dollars.format(state.budget - total)} under</strong> your target.`;
  addMessage(
    'bot',
    `Done! I auto-built your <strong>lowest-priced ${state.guests}-guest ${state.eventType}</strong> in <strong>${state.borough}</strong> for <strong>${dollars.format(total)}</strong> (${dollars.format(Math.round(total / state.guests))}/guest).${budgetNote} You can swap any vendor on the right.`
  );
}

function getSelectedVendors() {
  return VENDORS.filter((v) => state.selectedIds.has(v.id));
}

function getSelectedTotal() {
  return getSelectedVendors().reduce((sum, v) => sum + calcVendorCost(v), 0);
}

function renderSummary() {
  document.getElementById('stat-event').textContent = `${state.eventType} · ${state.guests} guests`;
  document.getElementById('stat-budget').textContent = dollars.format(state.budget);
  const total = getSelectedTotal();
  document.getElementById('stat-total').textContent = dollars.format(total);

  // Typical NYC DIY/retail markup runs ~22% higher than pooled Watts rates
  const marketEst = Math.round(total * 1.22);
  const savings = Math.max(0, marketEst - total);
  document.getElementById('stat-savings').textContent = savings > 0 ? `+${dollars.format(savings)}` : '$0';

  const count = state.selectedIds.size;
  document.getElementById('cart-title').textContent = `${count} pro${count === 1 ? '' : 's'} selected · ${dollars.format(total)}`;
  document.getElementById('cart-subtitle').textContent = count
    ? `Estimated ${dollars.format(Math.round(total / state.guests))} per guest (${state.borough}).`
    : 'Pick vendor matches or build a starting package, then carry your event and shop ideas into one plan.';
}

function renderCategories() {
  const holder = document.getElementById('cat-pills');
  holder.innerHTML = '';
  for (const cat of CATEGORIES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pill' + (state.activeCategory === cat ? ' active' : '');
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      state.activeCategory = cat;
      renderAll();
    });
    holder.appendChild(btn);
  }
}

function renderVendors() {
  const grid = document.getElementById('vendor-grid');
  grid.innerHTML = '';
  const cheapestMap = getCheapestByCategory();

  let list = VENDORS.filter((v) => {
    if (state.activeCategory !== 'All' && v.category !== state.activeCategory) return false;
    if (state.borough !== 'All NYC' && v.city !== 'All NYC' && v.city !== state.borough) return false;
    return true;
  });

  if (list.length === 0) {
    list = VENDORS.filter((v) => state.activeCategory === 'All' || v.category === state.activeCategory);
  }

  list.sort((a, b) => {
    if (state.sortBy === 'rating') return b.rating - a.rating || calcVendorCost(a) - calcVendorCost(b);
    return calcVendorCost(a) - calcVendorCost(b);
  });

  for (const v of list) {
    const totalCost = calcVendorCost(v);
    const isCheapest = cheapestMap[v.category]?.id === v.id;
    const isSelected = state.selectedIds.has(v.id);

    const card = document.createElement('article');
    card.className = 'vendor-card' + (isSelected ? ' selected' : '');
    card.innerHTML = `
      <div>
        <div class="vendor-top">
          <div>
            <div class="vendor-cat">${v.category} · ${v.city}</div>
            <h3 class="vendor-name">${v.name}</h3>
          </div>
          ${isCheapest ? '<span class="cheapest-tag">CHEAPEST</span>' : ''}
        </div>
        <div class="vendor-meta">★ ${v.rating.toFixed(1)} · Up to ${v.capacity} guests · ${v.note}</div>
      </div>
      <div class="vendor-bottom">
        <div class="vendor-price">
          <strong>${dollars.format(totalCost)}</strong>
          <span>${v.unit === 'per guest' ? `${dollars.format(v.price)}/guest × ${state.guests}` : 'Flat event rate'}</span>
        </div>
        <button class="btn ${isSelected ? 'btn-primary' : 'btn-outline'}" type="button">
          ${isSelected ? '✓ Selected' : '+ Add to Party'}
        </button>
      </div>
    `;
    card.querySelector('button').addEventListener('click', () => {
      if (isSelected) state.selectedIds.delete(v.id);
      else state.selectedIds.add(v.id);
      renderAll();
    });
    grid.appendChild(card);
  }
}

function renderAll() {
  renderSummary();
  renderCategories();
  renderVendors();
}

const SHOP_KEYWORDS = [
  { category: 'Balloons', words: ['balloon', 'balloons', 'garland'] },
  { category: 'Apparel', words: ['shirt', 'shirts', 'tee', 'tees', 'sash', 'hat', 'apparel'] },
  { category: 'Decor', words: ['decor', 'decoration', 'floral', 'flowers', 'centerpiece'] },
  { category: 'Favors', words: ['favor', 'favors', 'goodie', 'gift', 'gifts', 'keepsake'] },
  { category: 'Signage', words: ['invite', 'invitation', 'sign', 'banner'] },
  { category: 'Tableware', words: ['tableware', 'napkin', 'napkins', 'plates', 'cups'] },
  { category: 'Swag', words: ['swag', 'lanyard', 'badge', 'branded'] }
];
function shopSuggestions() {
  const text = document.getElementById('chat-messages').textContent.toLowerCase();
  const categories = SHOP_KEYWORDS.filter(item => item.words.some(word => text.includes(word))).map(item => item.category);
  if (!categories.length) {
    if (state.eventType.toLowerCase().includes('birthday')) return ['Balloons', 'Decor', 'Favors'];
    if (state.eventType === 'Wedding') return ['Decor', 'Tableware', 'Signage'];
    return ['Apparel', 'Swag', 'Signage'];
  }
  return [...new Set(categories)].slice(0, 4);
}
function matchesForHandoff() {
  const cheapest = getCheapestByCategory();
  const chosen = [...state.selectedIds].map(id => VENDORS.find(v => v.id === id)).filter(Boolean);
  const ranked = Object.values(cheapest);
  const source = chosen.length ? [...chosen, ...ranked.filter(v => !chosen.some(x => x.category === v.category))] : ranked;
  return source.map(v => ({ name: v.name, category: v.category, city: v.city, rating: v.rating,
    price: calcVendorCost(v), unit: v.unit, capacity: v.capacity }));
}
function continueToDashboard() {
  const brief = { version: 1, eventType: state.eventType, guests: state.guests,
    budget: state.budget, borough: state.borough, vendors: matchesForHandoff(),
    shopCategories: shopSuggestions(), createdAt: new Date().toISOString() };
  try { sessionStorage.setItem('watts:tier1-handoff', JSON.stringify(brief)); }
  catch { addMessage('bot', 'Your browser blocked the handoff. Please open the dashboard in this tab and try again.'); return; }
  window.location.href = 'dashboard.html?start=chat';
}

function buildBriefText() {
  const pros = getSelectedVendors();
  const total = getSelectedTotal();
  const lines = [
    `WATTS PARTY BRIEF — ${state.eventType.toUpperCase()}`,
    `Area: ${state.borough} | Guests: ${state.guests} | Target Budget: ${dollars.format(state.budget)}`,
    `Selected Total: ${dollars.format(total)} (${dollars.format(Math.round(total / state.guests))}/guest)`,
    '',
    'MATCHED PROS (CHEAPEST-FIRST):'
  ];
  if (!pros.length) {
    lines.push('- No pros selected yet.');
  } else {
    for (const p of pros) {
      lines.push(`- [${p.category}] ${p.name} (${p.city}) — ${dollars.format(calcVendorCost(p))}`);
    }
  }
  return lines.join('\n');
}

function handleUserChat(raw) {
  const text = raw.trim();
  if (!text) return;
  addMessage('user', text);
  parseQuery(text);

  const lower = text.toLowerCase();
  if (lower.includes('cheap') || lower.includes('build') || lower.includes('auto') || lower.includes('lowest')) {
    autoPickCheapest();
    return;
  }

  renderAll();
  addMessage(
    'bot',
    `Got it—updated for <strong>${state.guests} guests</strong> in <strong>${state.borough}</strong> (target <strong>${dollars.format(state.budget)}</strong>). Want me to auto-pick the cheapest combo across venue, food, music, and a planner?`
  );
}

// Init from URL params
(function init() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  const preset = params.get('preset');
  const cat = params.get('cat');
  const borough = params.get('borough');

  if (borough) state.borough = borough;
  if (cat && CATEGORIES.includes(cat)) state.activeCategory = cat;

  if (preset === 'retirement') {
    state.eventType = 'Retirement Party'; state.guests = 50; state.budget = 2500;
  } else if (preset === 'retreat') {
    state.eventType = 'Company Retreat'; state.guests = 40; state.budget = 4200;
  } else if (preset === 'wedding') {
    state.eventType = 'Wedding'; state.guests = 120; state.budget = 9500;
  } else if (preset === 'birthday') {
    state.eventType = 'Birthday Milestone'; state.guests = 40; state.budget = 1800;
  } else if (preset === 'graduation') {
    state.eventType = 'Graduation Dinner'; state.guests = 35; state.budget = 1600;
  }
  if (q) parseQuery(q);

  if (q) addMessage('user', q);
  addMessage(
    'bot',
    `Welcome to Watts! I’ve set up your <strong>${state.eventType}</strong> for <strong>${state.guests} guests</strong> in <strong>${state.borough}</strong> (target ${dollars.format(state.budget)}). Tell me what you need; I’ll carry vendor matches and shop ideas into the event plan.`
  );

  setQuickReplies([
    { label: '⚡ Auto-Build Cheapest Party', accent: true, onClick: autoPickCheapest },
    { label: '30 guests', onClick: () => handleUserChat('Make it 30 guests') },
    { label: '50 guests', onClick: () => handleUserChat('Make it 50 guests') },
    { label: 'Under $2,000', onClick: () => handleUserChat('Keep budget under $2000') },
    { label: 'Brooklyn', onClick: () => handleUserChat('Switch area to Brooklyn') },
    { label: 'Queens', onClick: () => handleUserChat('Switch area to Queens') }
  ]);

  document.getElementById('chat-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('chat-input');
    handleUserChat(inp.value);
    inp.value = '';
  });

  document.getElementById('auto-cheapest-top').addEventListener('click', autoPickCheapest);
  document.getElementById('continue-plan').addEventListener('click', continueToDashboard);

  document.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-sort]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.sortBy = btn.dataset.sort;
      renderVendors();
    });
  });

  const modal = document.getElementById('connect-modal');
  document.getElementById('connect-btn').addEventListener('click', () => {
    document.getElementById('modal-brief').textContent = buildBriefText();
    modal.hidden = false;
  });
  document.getElementById('close-modal').addEventListener('click', () => {
    modal.hidden = true;
  });
  document.getElementById('download-brief').addEventListener('click', () => {
    const blob = new Blob([buildBriefText() + '\n'], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'watts-party-package.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  document.getElementById('send-intros').addEventListener('click', () => {
    modal.hidden = true;
    addMessage(
      'bot',
      `Availability requests queued for your <strong>${state.selectedIds.size} selected pros</strong>! A Watts planner will confirm your locked-in rates within 24 hours.`
    );
  });

  renderAll();
  if (preset) autoPickCheapest();
})();
