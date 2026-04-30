/**
 * RAIL RADAR — Booking Page Logic
 * Simulates: sp_book_ticket (START TRANSACTION → SELECT FOR UPDATE → INSERT Ticket → INSERT Payment → COMMIT)
 */

let state = {
  train: null, schedule: null,
  selectedClass: null, selectedCoach: null, selectedSeat: null,
  passenger: null, payMethod: 'UPI',
  fare: 0, pnr: null
};

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  loadTrainFromParams();
});

function initNav() {
  window.addEventListener('scroll', () => {
    document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ── Load train from URL params ───────────────────────────────
function loadTrainFromParams() {
  const p = new URLSearchParams(window.location.search);
  const trainId = parseInt(p.get('train'));
  const src     = p.get('src')  || 'CSTM';
  const dst     = p.get('dst')  || 'PUNE';
  const date    = p.get('date') || '2025-05-05';
  const cls     = p.get('cls')  || '2AC';

  state.train    = RR.TRAINS.find(t => t.train_id === trainId) || RR.TRAINS[8];
  state.schedule = RR.SCHEDULES.find(s => s.train_id === state.train.train_id && s.source_code === src && s.dest_code === dst && s.journey_date === date)
                || RR.SCHEDULES.find(s => s.train_id === state.train.train_id);
  state.selectedClass = cls;

  renderBanner();
  renderClassTabs();
  renderCoachTabs();
  renderSeatGrid();
  updateSummary();
}

// ── Train info banner ────────────────────────────────────────
function renderBanner() {
  const t = state.train; const s = state.schedule;
  if (!t || !s) return;
  const duration = RR.formatDuration(s.departure, s.arrival);
  const typeBadge = RR.getTrainTypeBadge(t.train_type);
  document.getElementById('trainBanner').innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:var(--space-4);">
      <div>
        <div style="display:flex;align-items:center;gap:var(--space-3);">
          <span style="font-family:var(--font-heading);font-size:var(--text-xl);font-weight:800;">${t.train_name}</span>
          <span class="badge ${typeBadge}">${t.train_type}</span>
        </div>
        <div style="font-size:var(--text-xs);color:var(--gray-500);margin-top:4px;">🚂 ${t.train_number} · ${s.journey_date}</div>
      </div>
      <div style="display:flex;align-items:center;gap:var(--space-6);">
        <div style="text-align:center;">
          <div style="font-family:var(--font-heading);font-size:var(--text-xl);font-weight:800;">${s.departure}</div>
          <div style="font-size:var(--text-xs);color:var(--gray-500);">${RR.getStationName(s.source_code)}</div>
        </div>
        <div style="text-align:center;">
          <div style="font-size:var(--text-xs);color:var(--gray-500);">⏱ ${duration}</div>
          <div style="height:2px;width:80px;background:linear-gradient(90deg,var(--rr-blue-500),var(--rr-blue-300));border-radius:2px;margin:4px 0;"></div>
          <div style="font-size:var(--text-xs);color:var(--gray-500);">${s.distance_km} km</div>
        </div>
        <div style="text-align:center;">
          <div style="font-family:var(--font-heading);font-size:var(--text-xl);font-weight:800;">${s.arrival}</div>
          <div style="font-size:var(--text-xs);color:var(--gray-500);">${RR.getStationName(s.dest_code)}</div>
        </div>
      </div>
    </div>`;
  document.getElementById('bookingSubtitle').textContent =
    `${RR.getStationName(state.schedule?.source_code)} → ${RR.getStationName(state.schedule?.dest_code)}`;
}

// ── Class Tabs ───────────────────────────────────────────────
function renderClassTabs() {
  const t = state.train;
  const classMap = [
    { cls:'1AC', seats:t.seats_1ac, label:'1st AC (1A)' },
    { cls:'2AC', seats:t.seats_2ac, label:'2nd AC (2A)' },
    { cls:'3AC', seats:t.seats_3ac, label:'3rd AC (3A)' },
    { cls:'SL',  seats:t.seats_sl,  label:'Sleeper (SL)' },
  ].filter(c => c.seats > 0);

  document.getElementById('classTabs').innerHTML = classMap.map(c => `
    <button class="coach-tab ${c.cls===state.selectedClass?'active':''}" onclick="selectClass('${c.cls}')">
      ${c.label} · ${RR.formatCurrency(RR.calcFare(state.schedule?.distance_km||500, c.cls))}
      <span style="font-size:var(--text-xs);opacity:.7;margin-left:4px;">(${c.seats} avail)</span>
    </button>`).join('');
}

function selectClass(cls) {
  state.selectedClass = cls;
  state.selectedSeat  = null;
  state.selectedCoach = 'A';
  renderClassTabs();
  renderCoachTabs();
  renderSeatGrid();
  updateSummary();
}

// ── Coach Tabs ───────────────────────────────────────────────
function renderCoachTabs() {
  const coaches = state.selectedClass === 'SL' ? ['S1','S2','S3','S4'] :
                  state.selectedClass === '3AC' ? ['B1','B2','B3'] :
                  state.selectedClass === '2AC' ? ['A1','A2'] : ['H1'];
  state.selectedCoach = state.selectedCoach || coaches[0];

  document.getElementById('coachTabs').innerHTML = coaches.map(c => `
    <button class="coach-tab ${c===state.selectedCoach?'active':''}" onclick="selectCoach('${c}')">${c}</button>`).join('');
}

function selectCoach(coach) {
  state.selectedCoach = coach;
  state.selectedSeat  = null;
  renderCoachTabs();
  renderSeatGrid();
}

// ── Seat Grid ────────────────────────────────────────────────
function renderSeatGrid() {
  const grid = document.getElementById('seatGrid');
  const bookedSeats = getBookedSeats();
  const coach = state.selectedCoach || 'A1';
  const total = state.selectedClass === 'SL' ? 72 :
                state.selectedClass === '3AC' ? 64 :
                state.selectedClass === '2AC' ? 48 : 24;

  let html = '';
  for (let i = 1; i <= total; i++) {
    const seatId  = `${coach}-${i}`;
    const isBooked = bookedSeats.has(seatId);
    const isSelected = state.selectedSeat === seatId;
    const cls = isBooked ? 'booked' : isSelected ? 'selected' : 'available';
    html += `<div class="seat ${cls}" id="seat-${i}" onclick="${isBooked?'':
      `selectSeat('${seatId}')`}" title="${isBooked?'Booked':'Seat '+seatId}">${i}</div>`;
  }
  grid.innerHTML = html;
  document.getElementById('selectedSeatLabel').textContent =
    state.selectedSeat ? `✅ Seat ${state.selectedSeat} selected` : 'No seat selected';
}

function selectSeat(seatId) {
  state.selectedSeat = seatId;
  state.fare = RR.calcFare(state.schedule?.distance_km || 500, state.selectedClass);
  renderSeatGrid();
  updateSummary();
}

function getBookedSeats() {
  const tickets = RR.DB.getTickets();
  const s = state.schedule;
  if (!s) return new Set();
  return new Set(
    tickets
      .filter(t => t.train_id === state.train?.train_id &&
                   t.journey_date === s.journey_date &&
                   t.coach_class  === state.selectedClass &&
                   t.status !== 'Cancelled')
      .map(t => t.seat_number)
  );
}

// ── Summary Panel ────────────────────────────────────────────
function updateSummary() {
  const t = state.train; const s = state.schedule;
  if (!t || !s) return;
  document.getElementById('summaryRoute').textContent = `${s.source_code} → ${s.dest_code}`;

  const fare     = state.selectedClass ? RR.calcFare(s.distance_km || 500, state.selectedClass) : 0;
  const taxes    = Math.round(fare * 0.05);
  const total    = fare + taxes;
  state.fare     = total;

  document.getElementById('summaryDetails').innerHTML = `
    <div class="fare-row"><span>Train</span><span style="font-weight:600;">${t.train_number}</span></div>
    <div class="fare-row"><span>Date</span><span style="font-weight:600;">${s.journey_date}</span></div>
    <div class="fare-row"><span>Class</span><span style="font-weight:600;">${state.selectedClass || '—'}</span></div>
    <div class="fare-row"><span>Seat</span><span style="font-weight:600;">${state.selectedSeat || '—'}</span></div>`;

  document.getElementById('summaryFare').innerHTML = `
    <div class="fare-row"><span>Base Fare</span><span>${RR.formatCurrency(fare)}</span></div>
    <div class="fare-row"><span>Service Tax (5%)</span><span>${RR.formatCurrency(taxes)}</span></div>
    <div class="fare-total"><span>Total</span><span>${RR.formatCurrency(total)}</span></div>`;
}

// ── Step Navigation ──────────────────────────────────────────
function goStep2() {
  if (!state.selectedSeat) { showToast('Please select a seat first.', 'error'); return; }
  showStep(2);
}
function goStep1() { showStep(1); }
function goStep3() {
  const name   = document.getElementById('p-name').value.trim();
  const age    = document.getElementById('p-age').value;
  const gender = document.getElementById('p-gender').value;
  const phone  = document.getElementById('p-phone').value.trim();
  const email  = document.getElementById('p-email').value.trim();
  const idtype = document.getElementById('p-idtype').value;
  const idno   = document.getElementById('p-idno').value.trim();
  if (!name||!age||!gender||!phone||!email||!idtype||!idno) {
    showToast('Please fill all passenger details.', 'error'); return;
  }
  if (!/^[6-9]\d{9}$/.test(phone)) { showToast('Invalid phone number.', 'error'); return; }
  state.passenger = { full_name:name, age, gender, phone, email, id_type:idtype, id_number:idno };
  showStep(3);
}
function goStep2b() { showStep(2); }

function showStep(n) {
  [1,2,3,4].forEach(i => {
    document.getElementById(`stepContent${i}`)?.classList.toggle('hidden', i !== n);
    document.getElementById(`step${i}`)?.classList.toggle('active', i === n);
    document.getElementById(`step${i}`)?.classList.toggle('done',   i < n);
    document.getElementById(`step${i}l`)?.classList.toggle('active', i === n);
    if (i < n) document.getElementById(`line${i}`)?.classList.add('done');
    else document.getElementById(`line${i}`)?.classList.remove('done');
  });
}

// ── Payment (simulates sp_book_ticket with ACID) ─────────────
function processPayment() {
  const method = document.querySelector('input[name="payMethod"]:checked')?.value || 'UPI';
  const btn = document.getElementById('payBtn');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner" style="width:18px;height:18px;display:inline-block;"></span> Processing...';

  // Simulate network delay (mimics DB transaction time)
  setTimeout(() => {
    const pnr = RR.generatePNR();
    const ticket = {
      ticket_id:   Date.now(),
      pnr_number:  pnr,
      passenger_id: 99,
      train_id:    state.train.train_id,
      source_code: state.schedule.source_code,
      dest_code:   state.schedule.dest_code,
      journey_date:state.schedule.journey_date,
      coach_class: state.selectedClass,
      seat_number: state.selectedSeat,
      fare:        state.fare,
      status:      'Confirmed',
      booked_at:   new Date().toISOString(),
      passenger:   state.passenger,
      pay_method:  method,
    };
    RR.DB.addTicket(ticket);
    state.pnr = pnr;
    showConfirmation(ticket);
    showStep(4);
    btn.disabled = false;
    btn.innerHTML = '🔒 Pay Securely';
  }, 2000);
}

// ── Confirmation Screen ──────────────────────────────────────
function showConfirmation(ticket) {
  const t = state.train; const s = state.schedule;
  document.getElementById('confirmedTicket').innerHTML = `
    <div class="ticket-card" style="max-width:480px;margin:0 auto;">
      <div class="ticket-header">
        <div>
          <div style="font-size:var(--text-xs);opacity:.8;">PNR NUMBER</div>
          <div class="ticket-pnr">${ticket.pnr_number}</div>
        </div>
        <span class="badge badge-confirmed" style="font-size:var(--text-sm);padding:6px 14px;">✅ Confirmed</span>
      </div>
      <div class="ticket-body">
        <div class="ticket-route">
          <div>
            <div class="ticket-city">${s.source_code}</div>
            <div style="font-size:var(--text-xs);color:var(--gray-500);">${s.departure}</div>
          </div>
          <div class="ticket-arrow">🚂</div>
          <div>
            <div class="ticket-city">${s.dest_code}</div>
            <div style="font-size:var(--text-xs);color:var(--gray-500);">${s.arrival}</div>
          </div>
        </div>
        <div class="ticket-details-grid">
          <div><div class="ticket-detail-label">Train</div><div class="ticket-detail-value">${t.train_number}</div></div>
          <div><div class="ticket-detail-label">Date</div><div class="ticket-detail-value">${s.journey_date}</div></div>
          <div><div class="ticket-detail-label">Class</div><div class="ticket-detail-value">${ticket.coach_class}</div></div>
          <div><div class="ticket-detail-label">Seat</div><div class="ticket-detail-value">${ticket.seat_number}</div></div>
          <div><div class="ticket-detail-label">Passenger</div><div class="ticket-detail-value">${ticket.passenger?.full_name || 'N/A'}</div></div>
          <div><div class="ticket-detail-label">Fare Paid</div><div class="ticket-detail-value">${RR.formatCurrency(ticket.fare)}</div></div>
          <div style="grid-column:1/-1;"><div class="ticket-detail-label">Payment</div><div class="ticket-detail-value">${ticket.pay_method} · ✅ Success</div></div>
        </div>
        <div style="margin-top:var(--space-4);padding-top:var(--space-4);border-top:2px dashed var(--gray-200);text-align:center;">
          <div style="font-size:var(--text-xs);color:var(--gray-400);margin-bottom:var(--space-2);">DB TRANSACTION: START TRANSACTION → SELECT FOR UPDATE → INSERT Ticket → INSERT Payment → COMMIT</div>
          <div style="font-size:2rem;letter-spacing:4px;font-family:monospace;color:var(--gray-300);">▌▌ ▌▌▌ ▌ ▌▌▌▌ ▌▌ ▌▌▌ ▌▌▌▌ ▌</div>
        </div>
      </div>
    </div>`;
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
