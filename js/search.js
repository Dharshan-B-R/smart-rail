/**
 * RAIL RADAR — Search Page Logic
 * Implements SQL-equivalent: SELECT * FROM Active_Schedules WHERE source_code=? AND dest_code=? AND journey_date=?
 */

let allResults = [];
let filteredResults = [];
let currentSort = 'dep';

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  populateDropdowns();
  loadFromParams();
});

function initNav() {
  window.addEventListener('scroll', () => {
    document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 20);
  });
}

function populateDropdowns() {
  const stations = RR.STATIONS.sort((a,b) => a.city.localeCompare(b.city));
  ['src','dst'].forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    sel.innerHTML = `<option value="">From Station</option>` +
      stations.map(s => `<option value="${s.station_code}">${s.city} — ${s.station_name} (${s.station_code})</option>`).join('');
  });
}

function loadFromParams() {
  const p = new URLSearchParams(window.location.search);
  const src  = p.get('src')  || '';
  const dst  = p.get('dst')  || '';
  const date = p.get('date') || '2025-05-05';

  const srcEl   = document.getElementById('src');
  const dstEl   = document.getElementById('dst');
  const dateEl  = document.getElementById('journeyDate');
  if (srcEl)  srcEl.value  = src;
  if (dstEl)  dstEl.value  = dst;
  if (dateEl) { dateEl.min = '2025-01-01'; dateEl.value = date; }

  if (src && dst) {
    runSearch(src, dst, date);
  } else {
    document.getElementById('resultsCount').textContent = 'Enter source and destination to search trains.';
    showNoResults('Please select your From and To stations above.');
  }
}

function doSearch(e) {
  if (e) e.preventDefault();
  const src  = document.getElementById('src').value;
  const dst  = document.getElementById('dst').value;
  const date = document.getElementById('journeyDate').value;
  if (!src || !dst) { showToast('Please select both stations.', 'error'); return; }
  if (src === dst)  { showToast('From and To cannot be the same.', 'error'); return; }
  const params = new URLSearchParams({src, dst, date});
  window.location.href = `search.html?${params}`;
}

function swapSearch() {
  const src = document.getElementById('src');
  const dst = document.getElementById('dst');
  const tmp = src.value; src.value = dst.value; dst.value = tmp;
}

// ── Core search (mirrors Active_Schedules VIEW query) ────────
function runSearch(srcCode, dstCode, date) {
  const srcStation = RR.STATIONS.find(s => s.station_code === srcCode);
  const dstStation = RR.STATIONS.find(s => s.station_code === dstCode);

  if (srcStation && dstStation) {
    document.getElementById('heroSubtitle').textContent =
      `${srcStation.city} → ${dstStation.city} · ${formatDisplayDate(date)}`;
  }

  allResults = RR.searchTrains(srcCode, dstCode, date);
  filteredResults = [...allResults];
  sortResults(currentSort);
  renderResults();
}

// ── Render results ───────────────────────────────────────────
function renderResults() {
  const list = document.getElementById('resultsList');
  const count = document.getElementById('resultsCount');

  count.innerHTML = filteredResults.length > 0
    ? `Showing <strong>${filteredResults.length}</strong> train${filteredResults.length>1?'s':''}`
    : 'No trains found';

  if (filteredResults.length === 0) {
    showNoResults('No trains found for this route and date.<br>Try a different date or route.');
    return;
  }

  list.innerHTML = filteredResults.map(r => buildResultCard(r)).join('');
}

function buildResultCard(r) {
  const duration   = RR.formatDuration(r.departure, r.arrival);
  const typeBadge  = RR.getTrainTypeBadge(r.train_type);
  const viaStops   = r._via ? r._via.slice(1, -1) : [];
  const viaLabel   = viaStops.length
    ? `<span style="font-size:var(--text-xs);color:var(--rr-blue-600);">Via: ${viaStops.map(c => RR.STATIONS.find(s=>s.station_code===c)?.city||c).join(' → ')}</span>`
    : '';
  const fallbackBanner = r._dateFallback
    ? `<div style="background:#fef9c3;color:#92400e;font-size:var(--text-xs);padding:6px 14px;border-radius:var(--radius-md);margin-bottom:var(--space-3);display:flex;align-items:center;gap:6px;">⚠️ No trains on selected date — showing nearest available service (${r._origDate||''}${r.journey_date})</div>`
    : '';
  const connectionBanner = r._isConnection
    ? `<div style="background:#eff6ff;color:#1e3a8a;font-size:var(--text-xs);padding:6px 14px;border-radius:var(--radius-md);margin-bottom:var(--space-3);display:flex;align-items:center;gap:6px;">🔄 Connecting route via <strong>${RR.getStationName(r._transferStation)}</strong></div>`
    : '';

  const classes = buildClassPills(r);

  return `
    <div class="result-card mb-4" id="train-${r.train_id}">
      ${fallbackBanner}${connectionBanner}
      <div class="result-header">
        <div>
          <div style="display:flex;align-items:center;gap:var(--space-3);">
            <div class="result-train-name">${r.train_name}</div>
            <span class="badge ${typeBadge}">${r.train_type}</span>
          </div>
          <div class="result-train-no">🚂 ${r.train_number} · ${r.run_days || 'Daily'}</div>
          ${viaLabel}
        </div>
        <div style="text-align:right;">
          <div style="font-size:var(--text-xs);color:var(--gray-500);">Full route</div>
          <div style="font-size:var(--text-xs);color:var(--rr-blue-600);font-weight:500;">${r._isConnection ? `${r.source_code} → ${r._transferStation} → ${r.dest_code}` : (r._via||[r.source_code,r.dest_code]).join(' → ')}</div>
        </div>
      </div>
      <div class="result-journey">
        <div>
          <div class="result-time">${r.departure}</div>
          <div class="result-station">${RR.getStationName(r.source_code)}</div>
        </div>
        <div class="result-line">
          <div class="result-line-bar"></div>
          <div class="result-duration">⏱ ${duration} · ${r.distance_km} km</div>
        </div>
        <div style="text-align:right;">
          <div class="result-time">${r.arrival}</div>
          <div class="result-station">${RR.getStationName(r.dest_code)}</div>
        </div>
      </div>
      <div class="result-classes">${classes}</div>
    </div>`;
}

function buildClassPills(r) {
  const classes = [
    { cls:'1AC', seats: r.seats_1ac, label:'1st AC' },
    { cls:'2AC', seats: r.seats_2ac, label:'2nd AC' },
    { cls:'3AC', seats: r.seats_3ac, label:'3rd AC' },
    { cls:'SL',  seats: r.seats_sl,  label:'Sleeper' },
  ].filter(c => c.seats > 0 || r[`seats_${c.cls.toLowerCase().replace('ac','ac')}`] !== undefined);

  return classes.map(c => {
    const fare     = RR.calcFare(r.distance_km, c.cls);
    const avail    = r[`seats_${c.cls === '1AC'?'1ac': c.cls === '2AC'?'2ac': c.cls === '3AC'?'3ac':'sl'}`];
    const soldOut  = avail <= 0;
    const low      = avail <= 10 && avail > 0;
    return `
      <div class="class-pill ${soldOut?'sold-out':''}" onclick="${soldOut?'':
        `window.location.href='booking.html?train=${r.train_id}&src=${r.source_code}&dst=${r.dest_code}&date=${r.journey_date}&cls=${c.cls}'`}">
        <div class="class-name">${c.label}</div>
        <div class="class-price">${RR.formatCurrency(fare)}</div>
        <div class="class-seats" style="${low?'color:var(--rr-red);':''}">${soldOut?'Sold Out':low?`⚠️ ${avail} left`:`${avail} avail`}</div>
      </div>`;
  }).join('');
}

function showNoResults(msg) {
  document.getElementById('resultsList').innerHTML = `
    <div class="no-results">
      <div class="no-results-icon">🚉</div>
      <h3 style="font-size:var(--text-xl);font-weight:700;margin-bottom:var(--space-3);">No Trains Found</h3>
      <p style="color:var(--gray-500);">${msg}</p>
      <div style="margin-top:var(--space-6);font-size:var(--text-sm);color:var(--gray-400);">
        💡 <strong>Tip:</strong> Try date <strong>2025-05-05</strong> for demo data. Popular routes: CSTM → PUNE, MAS → SBC, BCT → NDLS
      </div>
    </div>`;
}

// ── Sort ─────────────────────────────────────────────────────
function sortResults(by) {
  currentSort = by;
  document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`sort-${by}`)?.classList.add('active');

  filteredResults.sort((a,b) => {
    if (by === 'dep')  return a.departure.localeCompare(b.departure);
    if (by === 'dur')  return RR.formatDuration(a.departure,a.arrival).localeCompare(RR.formatDuration(b.departure,b.arrival));
    if (by === 'fare') return RR.calcFare(a.distance_km,'SL') - RR.calcFare(b.distance_km,'SL');
    return 0;
  });
  renderResults();
}

// ── Filters ──────────────────────────────────────────────────
function applyFilters() {
  const typeChecked  = [...document.querySelectorAll('.filter-checkbox input[type=checkbox]')]
    .filter(c => c.checked && ['Rajdhani','Shatabdi','Vande Bharat','Duronto','Superfast','Express'].includes(c.value))
    .map(c => c.value);
  const timeChecked  = [...document.querySelectorAll('.filter-checkbox input[type=checkbox]')]
    .filter(c => c.checked && ['morning','afternoon','evening','night'].includes(c.value))
    .map(c => c.value);
  const classChecked = [...document.querySelectorAll('.filter-checkbox input[type=checkbox]')]
    .filter(c => c.checked && ['1AC','2AC','3AC','SL'].includes(c.value))
    .map(c => c.value);

  filteredResults = allResults.filter(r => {
    if (typeChecked.length && !typeChecked.includes(r.train_type)) return false;
    if (timeChecked.length) {
      const h = parseInt(r.departure.split(':')[0]);
      const slot = h >= 6&&h<12?'morning': h>=12&&h<18?'afternoon': h>=18?'evening':'night';
      if (!timeChecked.includes(slot)) return false;
    }
    if (classChecked.length) {
      const hasClass = classChecked.some(c => {
        const key = c==='SL'?'seats_sl': `seats_${c.toLowerCase()}`;
        return r[key] > 0;
      });
      if (!hasClass) return false;
    }
    return true;
  });

  sortResults(currentSort);
}

function clearFilters() {
  document.querySelectorAll('.filter-checkbox input[type=checkbox]').forEach(c => c.checked = false);
  filteredResults = [...allResults];
  sortResults(currentSort);
}

// ── Utilities ────────────────────────────────────────────────
function formatDisplayDate(d) {
  if (!d) return '';
  const dt = new Date(d);
  return dt.toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
}

function showToast(msg, type='info') {
  const icons = { success:'✅', error:'❌', warning:'⚠️', info:'ℹ️' };
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}
