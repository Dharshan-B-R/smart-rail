/**
 * RAIL RADAR — Portal (Home Page) Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  populateStationDropdowns();
  setMinDate();
  renderPopularRoutes();
  renderAnnouncements();
});

// ── Sticky Nav ─────────────────────────────────────────────
function initNav() {
  window.addEventListener('scroll', () => {
    document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ── Station Dropdowns ───────────────────────────────────────
function populateStationDropdowns() {
  const stations = RR.STATIONS.sort((a,b) => a.city.localeCompare(b.city));
  ['srcStation','dstStation'].forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    sel.innerHTML = `<option value="">Select Station</option>` +
      stations.map(s => `<option value="${s.station_code}">${s.city} — ${s.station_name} (${s.station_code})</option>`).join('');
  });
}



// ── Set minimum date ────────────────────────────────────────
function setMinDate() {
  const input = document.getElementById('journeyDate');
  if (input) {
    input.min = new Date().toISOString().split('T')[0];
    input.value = '2025-05-05'; // Demo default
  }
}

// ── Tab switcher ────────────────────────────────────────────
function switchTab(tab) {
  document.getElementById('tab-book').classList.toggle('active', tab === 'book');
  document.getElementById('tab-pnr').classList.toggle('active',  tab === 'pnr');
  document.getElementById('form-book').classList.toggle('hidden', tab !== 'book');
  document.getElementById('form-pnr').classList.toggle('hidden',  tab !== 'pnr');
  if (tab === 'pnr') {
    renderPNRList();
    setTimeout(() => document.getElementById('pnrInput')?.focus(), 100);
  }
}

// ── PNR Quick List ──────────────────────────────────────────
function renderPNRList() {
  const listEl = document.getElementById('pnrQuickList');
  if (!listEl) return;
  const tickets = RR.DB.getTickets();
  if (!tickets.length) { listEl.style.display = 'none'; return; }
  listEl.style.display = 'block';
  listEl.innerHTML = `
    <div style="font-size:var(--text-xs);color:var(--gray-500);font-weight:600;margin-bottom:var(--space-2);text-transform:uppercase;letter-spacing:.04em;">📋 Your Saved Bookings — click to check</div>
    <div style="display:flex;flex-wrap:wrap;gap:var(--space-2);">
      ${tickets.map(t => {
        const statusColor = t.status === 'Confirmed' ? 'var(--rr-green)' : t.status === 'Cancelled' ? 'var(--rr-red)' : 'var(--gray-500)';
        return `<button onclick="fillPNR('${t.pnr_number}')" style="padding:4px 12px;border-radius:var(--radius-full);border:1.5px solid var(--gray-200);font-size:var(--text-xs);font-weight:600;background:var(--white);cursor:pointer;transition:all .2s;" onmouseover="this.style.borderColor='var(--rr-blue-500)'" onmouseout="this.style.borderColor='var(--gray-200)'">
          <span style="color:${statusColor};margin-right:4px;">●</span>${t.pnr_number}
        </button>`;
      }).join('')}
    </div>`;
}

function fillPNR(pnr) {
  document.getElementById('pnrInput').value = pnr;
  checkPNR();
}

// ── Swap stations ───────────────────────────────────────────
function swapStations() {
  const src = document.getElementById('srcStation');
  const dst = document.getElementById('dstStation');
  const tmp = src.value;
  src.value = dst.value;
  dst.value = tmp;
}

// ── Search handler ──────────────────────────────────────────
function handleSearch(e) {
  e.preventDefault();
  const src  = document.getElementById('srcStation').value;
  const dst  = document.getElementById('dstStation').value;
  const date = document.getElementById('journeyDate').value;
  const cls  = document.getElementById('travelClass').value;

  if (!src || !dst) { showToast('Please select both From and To stations.', 'error'); return; }
  if (src === dst)   { showToast('From and To stations cannot be the same.', 'error'); return; }

  const params = new URLSearchParams({ src, dst, date, cls });
  window.location.href = `search.html?${params}`;
}

// ── PNR Status ──────────────────────────────────────────────
const MOCK_STATUSES = ['Confirmed', 'Confirmed', 'Confirmed', 'Waitlisted', 'RAC'];
const MOCK_COACHES  = ['1AC', '2AC', '3AC', 'SL'];

function checkPNR() {
  const pnr = document.getElementById('pnrInput').value.trim();
  if (pnr.length !== 10 || !/^\d{10}$/.test(pnr)) {
    showToast('Please enter a valid 10-digit PNR number.', 'error'); return;
  }

  const tickets = RR.DB.getTickets();
  let ticket    = tickets.find(t => t.pnr_number === pnr);
  const div     = document.getElementById('pnrResult');
  div.style.display = 'block';

  let isMock = false;
  if (!ticket) {
    // Generate a deterministic mock from the PNR digits
    isMock = true;
    const seed  = parseInt(pnr.slice(-3));
    const train = RR.TRAINS[seed % RR.TRAINS.length];
    const sched = RR.SCHEDULES.find(s => s.train_id === train.train_id) || RR.SCHEDULES[0];
    const cls   = MOCK_COACHES[seed % MOCK_COACHES.length];
    ticket = {
      pnr_number:   pnr,
      train_id:     train.train_id,
      source_code:  sched.source_code,
      dest_code:    sched.dest_code,
      journey_date: sched.journey_date,
      coach_class:  cls,
      seat_number:  `${cls === 'SL' ? 'S' : cls === '3AC' ? 'B' : cls === '2AC' ? 'A' : 'H'}${(seed % 4) + 1}-${(seed % 60) + 1}`,
      fare:         RR.calcFare(sched.distance_km, cls),
      status:       MOCK_STATUSES[seed % MOCK_STATUSES.length],
      passenger:    { full_name: 'Demo Passenger' },
    };
  }

  const train = RR.TRAINS.find(t => t.train_id === ticket.train_id);
  const sched = RR.SCHEDULES.find(s => s.train_id === ticket.train_id) || {};
  const statusColor = { Confirmed:'var(--rr-green)', Cancelled:'var(--rr-red)', Waitlisted:'var(--rr-amber)', RAC:'var(--rr-orange)', Completed:'var(--gray-500)' }[ticket.status] || 'var(--gray-500)';
  const statusBadge = ticket.status === 'Confirmed' ? 'badge-confirmed' : ticket.status === 'Cancelled' ? 'badge-cancelled' : 'badge-waitlisted';

  div.innerHTML = `
    ${isMock ? `<div style="background:#fef9c3;color:#92400e;font-size:var(--text-xs);padding:6px 14px;border-radius:var(--radius-md);margin-bottom:var(--space-3);display:flex;align-items:center;gap:6px;">🎭 Demo mode — showing simulated status for PNR <strong>${pnr}</strong></div>` : ''}
    <div style="background:var(--rr-blue-50);border:1.5px solid var(--rr-blue-200);border-radius:var(--radius-lg);padding:var(--space-5);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-4);">
        <div>
          <div style="font-size:var(--text-xs);color:var(--gray-500);">PNR NUMBER</div>
          <div style="font-family:var(--font-heading);font-size:var(--text-xl);font-weight:800;letter-spacing:.05em;">${ticket.pnr_number}</div>
        </div>
        <span class="badge ${statusBadge}" style="font-size:var(--text-sm);padding:6px 16px;font-weight:700;">${ticket.status}</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:var(--space-4);">
        <div><div style="font-size:var(--text-xs);color:var(--gray-500);margin-bottom:2px;">TRAIN</div><div style="font-weight:700;font-size:var(--text-sm);">${train?.train_name || 'N/A'}</div><div style="font-size:var(--text-xs);color:var(--gray-400);">${train?.train_number || ''}</div></div>
        <div><div style="font-size:var(--text-xs);color:var(--gray-500);margin-bottom:2px;">JOURNEY</div><div style="font-weight:700;font-size:var(--text-sm);">${ticket.source_code} → ${ticket.dest_code}</div><div style="font-size:var(--text-xs);color:var(--gray-400);">${sched.departure || ''} → ${sched.arrival || ''}</div></div>
        <div><div style="font-size:var(--text-xs);color:var(--gray-500);margin-bottom:2px;">DATE</div><div style="font-weight:700;font-size:var(--text-sm);">${ticket.journey_date}</div></div>
        <div><div style="font-size:var(--text-xs);color:var(--gray-500);margin-bottom:2px;">CLASS</div><div style="font-weight:700;font-size:var(--text-sm);">${ticket.coach_class}</div></div>
        <div><div style="font-size:var(--text-xs);color:var(--gray-500);margin-bottom:2px;">SEAT</div><div style="font-weight:700;font-size:var(--text-sm);">${ticket.seat_number}</div></div>
        <div><div style="font-size:var(--text-xs);color:var(--gray-500);margin-bottom:2px;">FARE</div><div style="font-weight:700;font-size:var(--text-sm);">${RR.formatCurrency(ticket.fare)}</div></div>
      </div>
      ${ticket.passenger?.full_name ? `<div style="margin-top:var(--space-4);padding-top:var(--space-3);border-top:1px solid var(--rr-blue-100);font-size:var(--text-xs);color:var(--gray-500);">👤 Passenger: <strong>${ticket.passenger.full_name}</strong></div>` : ''}
    </div>`;
}

// ── Popular Routes ──────────────────────────────────────────
const POPULAR_ROUTES = [
  { from:'Mumbai',   fromCode:'CSTM', to:'Pune',      toCode:'PUNE', trains:15, duration:'3h 15m', bg:'linear-gradient(135deg,#667eea,#764ba2)', emoji:'🌇' },
  { from:'New Delhi',fromCode:'NDLS', to:'Agra',      toCode:'AGC',  trains:12, duration:'1h 40m', bg:'linear-gradient(135deg,#f093fb,#f5576c)', emoji:'🕌' },
  { from:'Chennai',  fromCode:'MAS',  to:'Bengaluru', toCode:'SBC',  trains:9,  duration:'4h 50m', bg:'linear-gradient(135deg,#4facfe,#00f2fe)', emoji:'🌴' },
  { from:'Kolkata',  fromCode:'HWH',  to:'New Delhi', toCode:'NDLS', trains:8,  duration:'17h 15m',bg:'linear-gradient(135deg,#43e97b,#38f9d7)', emoji:'🏛️' },
  { from:'Mumbai',   fromCode:'BCT',  to:'Ahmedabad', toCode:'ADI',  trains:10, duration:'5h 40m', bg:'linear-gradient(135deg,#fa709a,#fee140)', emoji:'🏙️' },
  { from:'Mumbai',   fromCode:'CSTM', to:'Bengaluru', toCode:'SBC',  trains:7,  duration:'15h 20m',bg:'linear-gradient(135deg,#a18cd1,#fbc2eb)', emoji:'🌆' },
  { from:'New Delhi',fromCode:'NDLS', to:'Jaipur',    toCode:'JP',   trains:11, duration:'4h 30m', bg:'linear-gradient(135deg,#ffecd2,#fcb69f)', emoji:'🏯' },
  { from:'Hyderabad',fromCode:'HYB',  to:'Bengaluru', toCode:'SBC',  trains:6,  duration:'6h 10m', bg:'linear-gradient(135deg,#a1c4fd,#c2e9fb)', emoji:'🔬' },
];

function renderPopularRoutes() {
  const grid = document.getElementById('popularRoutes');
  if (!grid) return;
  const display = POPULAR_ROUTES.slice(0,4);
  grid.innerHTML = display.map(r => `
    <div class="route-card card-hover" onclick="quickSearch('${r.fromCode}','${r.toCode}')">
      <div style="height:200px;background:${r.bg};position:relative;border-radius:var(--radius-xl);overflow:hidden;">
        <div class="route-card-overlay"></div>
        <div style="position:absolute;top:var(--space-4);left:var(--space-4);font-size:2rem;">${r.emoji}</div>
        <div class="route-card-popular">🔥 Popular</div>
        <div class="route-card-content">
          <div class="route-card-cities">${r.from} → ${r.to}</div>
          <div class="route-card-meta">
            <span class="route-card-pill">🚂 ${r.trains} trains</span>
            <span class="route-card-pill">⏱ ${r.duration}</span>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function quickSearch(src, dst) {
  window.location.href = `search.html?src=${src}&dst=${dst}&date=2025-05-05`;
}

// ── Announcements ───────────────────────────────────────────
const ANNOUNCEMENTS = [
  { type:'Service Update', typeColor:'var(--rr-green)', tag:'Active',   tagClass:'badge-confirmed',
    title:'Vande Bharat Fleet Expansion — 8 New Routes Added',
    body:'Indian Railways has added 8 new Vande Bharat routes connecting tier-2 cities across India.',
    date:'May 1, 2025' },
  { type:'Schedule',       typeColor:'var(--rr-blue-600)', tag:'Upcoming', tagClass:'badge-waitlisted',
    title:'Summer Special Trains — Additional Services from May 15',
    body:'Special trains have been scheduled during summer vacations to meet increased passenger demand.',
    date:'April 28, 2025' },
  { type:'Announcement',   typeColor:'var(--rr-orange)', tag:'Important', tagClass:'badge-rajdhani',
    title:'PNR Charting — New 4-Hour Policy Effective Immediately',
    body:'Reservation charts will now be prepared 4 hours before departure instead of 2 hours.',
    date:'April 25, 2025' },
];

function renderAnnouncements() {
  const grid = document.getElementById('announcementsGrid');
  if (!grid) return;
  grid.innerHTML = ANNOUNCEMENTS.map(a => `
    <div class="announcement-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-3);">
        <span class="ann-type" style="color:${a.typeColor};">${a.type}</span>
        <span class="badge ${a.tagClass}">${a.tag}</span>
      </div>
      <div class="ann-title">${a.title}</div>
      <p style="font-size:var(--text-sm);color:var(--gray-500);line-height:1.6;margin:var(--space-2) 0;">${a.body}</p>
      <div class="ann-date">📅 ${a.date}</div>
    </div>
  `).join('');
}

// ── Toast notifications ─────────────────────────────────────
function showToast(msg, type = 'info') {
  const icons = { success:'✅', error:'❌', warning:'⚠️', info:'ℹ️' };
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}
