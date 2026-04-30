/**
 * RAIL RADAR — Admin Dashboard Logic
 * Renders all charts, live train table, network map, maintenance schedule.
 */

document.addEventListener('DOMContentLoaded', () => {
  startClock();
  renderLiveTrains();
  renderMaintenanceSchedule();
  drawRevenueChart();
  drawNetworkMap();
  animateProgressBars();
  startLiveUpdates();
});

// ── Live Clock ───────────────────────────────────────────────
function startClock() {
  function tick() {
    const now = new Date();
    document.getElementById('liveTime').textContent =
      now.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
  }
  tick();
  setInterval(tick, 1000);
}

// ── Live Train Table ─────────────────────────────────────────
function renderLiveTrains() {
  const tbody = document.getElementById('liveTrainBody');
  if (!tbody) return;
  tbody.innerHTML = RR.LIVE_TRAINS.map(t => {
    const statusDot = t.status === 'On Time' ? 'status-on-time' : 'status-delayed';
    const delayBadge = t.delay_min > 0
      ? `<span class="admin-badge admin-badge-orange">+${t.delay_min}m</span>`
      : `<span class="admin-badge admin-badge-green">On Time</span>`;
    return `
      <tr>
        <td>
          <div style="font-weight:700;color:var(--white);">${t.train_no}</div>
          <div style="font-size:var(--text-xs);color:var(--admin-muted);">${t.train_name}</div>
        </td>
        <td style="font-size:var(--text-xs);">${t.from} → ${t.to}</td>
        <td style="font-size:var(--text-xs);color:var(--admin-muted);">${t.current_station}</td>
        <td>
          <span style="font-family:var(--font-heading);font-weight:700;color:var(--admin-accent);">${t.speed_kmh}</span>
          <span style="font-size:var(--text-xs);color:var(--admin-muted);"> km/h</span>
        </td>
        <td>${delayBadge}</td>
        <td style="font-weight:600;color:var(--admin-text);">${t.eta}</td>
      </tr>`;
  }).join('');
}

// ── Maintenance Schedule ─────────────────────────────────────
function renderMaintenanceSchedule() {
  const div = document.getElementById('maintenanceList');
  if (!div) return;
  const priorityClass = { High:'admin-badge-red', Medium:'admin-badge-orange', Low:'admin-badge-blue' };

  div.innerHTML = RR.MAINTENANCE_SCHEDULE.map(m => `
    <div class="maintenance-item">
      <div class="maintenance-date">
        <div class="maintenance-day">${m.date.split(' ')[0]}</div>
        <div class="maintenance-month">${m.date.split(' ')[1]}</div>
      </div>
      <div style="flex:1;">
        <div style="font-size:var(--text-sm);font-weight:600;color:var(--white);">${m.task}</div>
        <div style="font-size:var(--text-xs);color:var(--admin-muted);margin-top:2px;">${m.train}</div>
      </div>
      <span class="admin-badge ${priorityClass[m.priority]}">${m.priority}</span>
    </div>`).join('');
}

// ── Revenue Bar Chart (pure SVG/Canvas — no external library) ─
function drawRevenueChart() {
  const canvas = document.getElementById('revenueChart');
  if (!canvas) return;

  canvas.width  = canvas.parentElement.clientWidth || 600;
  canvas.height = 180;
  const ctx = canvas.getContext('2d');
  const data = RR.WEEKLY_REVENUE;
  const maxRev = Math.max(...data.map(d => d.revenue));
  const W = canvas.width; const H = canvas.height;
  const pad = { top:20, right:20, bottom:40, left:60 };
  const chartW = W - pad.left - pad.right;
  const chartH = H - pad.top  - pad.bottom;
  const barW   = (chartW / data.length) * 0.55;
  const gap    = chartW / data.length;

  ctx.clearRect(0, 0, W, H);

  // Grid lines
  ctx.strokeStyle = 'rgba(255,255,255,.06)';
  ctx.lineWidth   = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + chartH - (i / 4) * chartH;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(W - pad.right, y); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.3)';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('₹' + Math.round((maxRev / 4 * i) / 1000) + 'K', pad.left - 6, y + 4);
  }

  // Bars with gradient
  data.forEach((d, i) => {
    const x = pad.left + i * gap + (gap - barW) / 2;
    const h = (d.revenue / maxRev) * chartH;
    const y = pad.top + chartH - h;

    const grad = ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, '#f97316');
    grad.addColorStop(1, 'rgba(249,115,22,.3)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, h, [4, 4, 0, 0]);
    ctx.fill();

    // Value label on top
    ctx.fillStyle = 'rgba(255,255,255,.8)';
    ctx.font = 'bold 10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('₹' + Math.round(d.revenue / 1000) + 'K', x + barW / 2, y - 6);

    // Day label
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.font = '11px Inter, sans-serif';
    ctx.fillText(d.day, x + barW / 2, pad.top + chartH + 20);
  });

  // Bookings line
  ctx.beginPath();
  ctx.strokeStyle = '#60a5fa';
  ctx.lineWidth = 2;
  data.forEach((d, i) => {
    const x = pad.left + i * gap + gap / 2;
    const y = pad.top + chartH - (d.bookings / Math.max(...data.map(d => d.bookings))) * chartH;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Dot on each point
  data.forEach((d, i) => {
    const x = pad.left + i * gap + gap / 2;
    const y = pad.top + chartH - (d.bookings / Math.max(...data.map(d => d.bookings))) * chartH;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#60a5fa';
    ctx.fill();
  });

  // Legend
  ctx.fillStyle = '#f97316';
  ctx.fillRect(pad.left, H - 10, 12, 4);
  ctx.fillStyle = 'rgba(255,255,255,.5)';
  ctx.font = '10px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Revenue (₹)', pad.left + 16, H - 6);

  ctx.fillStyle = '#60a5fa';
  ctx.fillRect(pad.left + 110, H - 10, 12, 4);
  ctx.fillStyle = 'rgba(255,255,255,.5)';
  ctx.fillText('Bookings', pad.left + 126, H - 6);
}

// ── Network Map (SVG, node-link diagram) ─────────────────────
function drawNetworkMap() {
  const svg = document.getElementById('mapSvg');
  if (!svg) return;

  const nodes = [
    { code:'NDLS', label:'New Delhi',  x:38, y:18, status:'on-time' },
    { code:'LKO',  label:'Lucknow',   x:55, y:30, status:'on-time' },
    { code:'PNBE', label:'Patna',     x:68, y:25, status:'delayed' },
    { code:'HWH',  label:'Kolkata',   x:82, y:28, status:'on-time' },
    { code:'AGC',  label:'Agra',      x:42, y:30, status:'on-time' },
    { code:'BPL',  label:'Bhopal',    x:40, y:50, status:'on-time' },
    { code:'NGP',  label:'Nagpur',    x:52, y:58, status:'delayed' },
    { code:'BCT',  label:'Mumbai',    x:28, y:65, status:'on-time' },
    { code:'PUNE', label:'Pune',      x:32, y:72, status:'on-time' },
    { code:'HYB',  label:'Hyderabad', x:50, y:72, status:'on-time' },
    { code:'SBC',  label:'Bengaluru', x:45, y:85, status:'on-time' },
    { code:'MAS',  label:'Chennai',   x:58, y:88, status:'on-time' },
    { code:'ADI',  label:'Ahmedabad', x:22, y:48, status:'on-time' },
    { code:'JP',   label:'Jaipur',    x:28, y:30, status:'on-time' },
    { code:'MYS',  label:'Mysuru',    x:42, y:92, status:'on-time' },
  ];

  const edges = [
    ['NDLS','LKO'],['LKO','PNBE'],['PNBE','HWH'],
    ['NDLS','AGC'],['AGC','BPL'],['BPL','NGP'],['NGP','HYB'],['HYB','SBC'],
    ['BCT','PUNE'],['PUNE','HYB'],['HYB','MAS'],['SBC','MYS'],['SBC','MAS'],
    ['BCT','ADI'],['ADI','NDLS'],['NDLS','JP'],
  ];

  const W = svg.parentElement.clientWidth || 500;
  const H = 260;
  svg.setAttribute('viewBox', `0 0 100 100`);
  svg.setAttribute('preserveAspectRatio', 'none');

  // Draw edges
  edges.forEach(([a, b]) => {
    const na = nodes.find(n => n.code === a);
    const nb = nodes.find(n => n.code === b);
    if (!na || !nb) return;
    const line = document.createElementNS('http://www.w3.org/2000/svg','line');
    line.setAttribute('x1', na.x); line.setAttribute('y1', na.y);
    line.setAttribute('x2', nb.x); line.setAttribute('y2', nb.y);
    line.setAttribute('stroke', 'rgba(255,255,255,.1)');
    line.setAttribute('stroke-width', '.5');
    svg.appendChild(line);
  });

  // Draw nodes
  nodes.forEach(n => {
    const color = n.status === 'on-time' ? '#10b981' : '#f59e0b';
    const g = document.createElementNS('http://www.w3.org/2000/svg','g');

    const circle = document.createElementNS('http://www.w3.org/2000/svg','circle');
    circle.setAttribute('cx', n.x); circle.setAttribute('cy', n.y);
    circle.setAttribute('r', '2.5');
    circle.setAttribute('fill', color);
    circle.setAttribute('opacity', '.9');

    const label = document.createElementNS('http://www.w3.org/2000/svg','text');
    label.setAttribute('x', n.x); label.setAttribute('y', n.y + 5.5);
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('font-size', '2.2');
    label.setAttribute('fill', 'rgba(255,255,255,.5)');
    label.textContent = n.code;

    g.appendChild(circle);
    g.appendChild(label);
    svg.appendChild(g);
  });
}

// ── Animate Progress Bars ─────────────────────────────────────
function animateProgressBars() {
  document.querySelectorAll('.progress-bar').forEach(bar => {
    const width = bar.style.width;
    bar.style.width = '0%';
    setTimeout(() => { bar.style.width = width; }, 300);
  });
}

// ── Live Updates (simulate real-time data) ────────────────────
function startLiveUpdates() {
  setInterval(() => {
    // Simulate speed fluctuations
    const rows = document.querySelectorAll('#liveTrainBody tr');
    rows.forEach(row => {
      const speedCell = row.children[3];
      if (!speedCell) return;
      const currentSpeed = parseInt(speedCell.querySelector('span').textContent);
      const newSpeed = Math.max(60, Math.min(150, currentSpeed + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 5)));
      speedCell.querySelector('span').textContent = newSpeed;
    });
  }, 3000);
}

window.addEventListener('resize', drawRevenueChart);
