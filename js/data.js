/**
 * RAIL RADAR — Mock Data Layer
 * Mirrors the RailRadarDB schema exactly.
 * Used for demo mode (no backend required).
 *
 * In production, replace these with fetch() calls to the Flask API:
 *   const trains = await fetch('/api/trains/search?source=MAS&destination=SBC&date=2025-05-05').then(r=>r.json());
 */

// ── TABLE: Station ─────────────────────────────────────────
const STATIONS = [
  { station_id:1,  station_code:'NDLS', station_name:'New Delhi Railway Station',              city:'New Delhi',  state:'Delhi',          zone:'Northern' },
  { station_id:2,  station_code:'CSTM', station_name:'Chhatrapati Shivaji Maharaj Terminus',   city:'Mumbai',     state:'Maharashtra',     zone:'Central' },
  { station_id:3,  station_code:'HWH',  station_name:'Howrah Junction',                        city:'Kolkata',    state:'West Bengal',     zone:'Eastern' },
  { station_id:4,  station_code:'MAS',  station_name:'Chennai Central',                        city:'Chennai',    state:'Tamil Nadu',      zone:'Southern' },
  { station_id:5,  station_code:'SBC',  station_name:'KSR Bengaluru City Junction',            city:'Bengaluru',  state:'Karnataka',       zone:'South Western' },
  { station_id:6,  station_code:'HYB',  station_name:'Hyderabad Deccan',                       city:'Hyderabad',  state:'Telangana',       zone:'South Central' },
  { station_id:7,  station_code:'PUNE', station_name:'Pune Junction',                          city:'Pune',       state:'Maharashtra',     zone:'Central' },
  { station_id:8,  station_code:'ADI',  station_name:'Ahmedabad Junction',                     city:'Ahmedabad',  state:'Gujarat',         zone:'Western' },
  { station_id:9,  station_code:'JP',   station_name:'Jaipur Junction',                        city:'Jaipur',     state:'Rajasthan',       zone:'North Western' },
  { station_id:10, station_code:'LKO',  station_name:'Lucknow Charbagh',                       city:'Lucknow',    state:'Uttar Pradesh',   zone:'Northern' },
  { station_id:11, station_code:'NGP',  station_name:'Nagpur Junction',                        city:'Nagpur',     state:'Maharashtra',     zone:'South East Central' },
  { station_id:12, station_code:'BPL',  station_name:'Bhopal Junction',                        city:'Bhopal',     state:'Madhya Pradesh',  zone:'West Central' },
  { station_id:13, station_code:'AGC',  station_name:'Agra Cantt',                             city:'Agra',       state:'Uttar Pradesh',   zone:'North Central' },
  { station_id:14, station_code:'BSB',  station_name:'Varanasi Junction',                      city:'Varanasi',   state:'Uttar Pradesh',   zone:'Northern' },
  { station_id:15, station_code:'PNBE', station_name:'Patna Junction',                         city:'Patna',      state:'Bihar',           zone:'Eastern' },
  { station_id:16, station_code:'ST',   station_name:'Surat Railway Station',                  city:'Surat',      state:'Gujarat',         zone:'Western' },
  { station_id:17, station_code:'CBE',  station_name:'Coimbatore Junction',                    city:'Coimbatore', state:'Tamil Nadu',      zone:'Southern' },
  { station_id:18, station_code:'ERS',  station_name:'Ernakulam Junction',                     city:'Kochi',      state:'Kerala',          zone:'Southern' },
  { station_id:19, station_code:'MYS',  station_name:'Mysuru Junction',                        city:'Mysuru',     state:'Karnataka',       zone:'South Western' },
  { station_id:20, station_code:'BCT',  station_name:'Mumbai Central',                         city:'Mumbai',     state:'Maharashtra',     zone:'Western' },
];

// ── TABLE: Train ─────────────────────────────────────────────
const TRAINS = [
  { train_id:1,  train_number:'12301', train_name:'Howrah Rajdhani Express',       train_type:'Rajdhani',    seats_1ac:18, seats_2ac:96,  seats_3ac:144, seats_sl:0,   status:'Active' },
  { train_id:2,  train_number:'12951', train_name:'Mumbai Rajdhani Express',       train_type:'Rajdhani',    seats_1ac:18, seats_2ac:108, seats_3ac:162, seats_sl:0,   status:'Active' },
  { train_id:3,  train_number:'12002', train_name:'Bhopal Shatabdi Express',       train_type:'Shatabdi',    seats_1ac:0,  seats_2ac:0,   seats_3ac:0,   seats_sl:530, status:'Active' },
  { train_id:4,  train_number:'22439', train_name:'New Delhi–Ranchi Vande Bharat', train_type:'Vande Bharat',seats_1ac:0,  seats_2ac:52,  seats_3ac:0,   seats_sl:868, status:'Active' },
  { train_id:5,  train_number:'12213', train_name:'Yesvantpur Duronto Express',    train_type:'Duronto',     seats_1ac:18, seats_2ac:72,  seats_3ac:216, seats_sl:288, status:'Active' },
  { train_id:6,  train_number:'12627', train_name:'Karnataka Express',             train_type:'Superfast',   seats_1ac:18, seats_2ac:72,  seats_3ac:288, seats_sl:432, status:'Active' },
  { train_id:7,  train_number:'12621', train_name:'Tamil Nadu Express',            train_type:'Superfast',   seats_1ac:18, seats_2ac:72,  seats_3ac:360, seats_sl:540, status:'Active' },
  { train_id:8,  train_number:'12027', train_name:'Chennai Shatabdi Express',      train_type:'Shatabdi',    seats_1ac:0,  seats_2ac:0,   seats_3ac:0,   seats_sl:650, status:'Active' },
  { train_id:9,  train_number:'12123', train_name:'Deccan Queen Express',          train_type:'Express',     seats_1ac:0,  seats_2ac:64,  seats_3ac:128, seats_sl:256, status:'Active' },
  { train_id:10, train_number:'12009', train_name:'Mumbai Ahmedabad Shatabdi',     train_type:'Shatabdi',    seats_1ac:0,  seats_2ac:0,   seats_3ac:0,   seats_sl:780, status:'Active' },
  { train_id:11, train_number:'12049', train_name:'Gatimaan Express',              train_type:'Shatabdi',    seats_1ac:0,  seats_2ac:56,  seats_3ac:0,   seats_sl:420, status:'Active' },
  { train_id:12, train_number:'12269', train_name:'Chennai Duronto Express',       train_type:'Duronto',     seats_1ac:18, seats_2ac:72,  seats_3ac:216, seats_sl:0,   status:'Active' },
  { train_id:13, train_number:'12165', train_name:'LTT Mysuru Express',            train_type:'Express',     seats_1ac:0,  seats_2ac:64,  seats_3ac:192, seats_sl:384, status:'Active' },
  { train_id:14, train_number:'12615', train_name:'Grand Trunk Express',           train_type:'Superfast',   seats_1ac:18, seats_2ac:72,  seats_3ac:360, seats_sl:504, status:'Active' },
  { train_id:15, train_number:'12723', train_name:'Telangana Express',             train_type:'Superfast',   seats_1ac:18, seats_2ac:72,  seats_3ac:288, seats_sl:432, status:'Maintenance' },
];

// ── Fare Table (₹ per km per class approx.) ──────────────────
const FARE_TABLE = {
  '1AC':  { base: 500, perKm: 4.50 },
  '2AC':  { base: 300, perKm: 2.80 },
  '3AC':  { base: 150, perKm: 1.80 },
  'SL':   { base:  50, perKm: 0.55 },
};

function calcFare(distanceKm, cls) {
  const f = FARE_TABLE[cls];
  return Math.round((f.base + f.perKm * distanceKm) / 5) * 5;
}

// ── Stop-time helper: approximate arrival at an intermediate stop ─
function interpolateTime(depTime, arrTime, fraction) {
  const [dh, dm] = depTime.split(':').map(Number);
  let   [ah, am] = arrTime.split(':').map(Number);
  if (ah < dh) ah += 24;
  const totalMin = (ah * 60 + am) - (dh * 60 + dm);
  const mins = dh * 60 + dm + Math.round(totalMin * fraction);
  return `${String(Math.floor(mins / 60) % 24).padStart(2,'0')}:${String(mins % 60).padStart(2,'0')}`;
}

// ── Active Schedules ────────────────────────────────────────────
// Each entry is one FULL train journey. The smart searchTrains()
// below derives any intermediate-station pair automatically.
const SCHEDULES = [
  // 12301 Howrah Rajdhani: HWH → PNBE → BSB → NDLS
  { schedule_id:1,  train_id:1, source_code:'HWH',  dest_code:'NDLS', journey_date:'2025-05-05', departure:'16:50', arrival:'10:05', distance_km:1441, run_days:'Mon,Wed,Fri,Sun', stops:['HWH','PNBE','BSB','NDLS'] },
  { schedule_id:2,  train_id:1, source_code:'HWH',  dest_code:'NDLS', journey_date:'2025-05-07', departure:'16:50', arrival:'10:05', distance_km:1441, run_days:'Mon,Wed,Fri,Sun', stops:['HWH','PNBE','BSB','NDLS'] },
  // 12951 Mumbai Rajdhani: BCT → ST → ADI → NDLS (May 5)
  { schedule_id:3,  train_id:2, source_code:'BCT',  dest_code:'NDLS', journey_date:'2025-05-05', departure:'17:00', arrival:'08:35', distance_km:1386, run_days:'Daily',           stops:['BCT','ST','ADI','NDLS'] },
  { schedule_id:4,  train_id:2, source_code:'BCT',  dest_code:'NDLS', journey_date:'2025-05-07', departure:'17:00', arrival:'08:35', distance_km:1386, run_days:'Daily',           stops:['BCT','ST','ADI','NDLS'] },
  // 12002 Bhopal Shatabdi: NDLS → AGC → BPL (May 5, 7)
  { schedule_id:5,  train_id:3, source_code:'NDLS', dest_code:'BPL',  journey_date:'2025-05-05', departure:'06:00', arrival:'14:00', distance_km:702,  run_days:'Mon–Sat',         stops:['NDLS','AGC','BPL'] },
  { schedule_id:6,  train_id:3, source_code:'NDLS', dest_code:'BPL',  journey_date:'2025-05-07', departure:'06:00', arrival:'14:00', distance_km:702,  run_days:'Mon–Sat',         stops:['NDLS','AGC','BPL'] },
  // 22439 Vande Bharat: NDLS → LKO → PNBE → BSB
  { schedule_id:7,  train_id:4,  source_code:'NDLS', dest_code:'BSB',  journey_date:'2025-05-05', departure:'06:00', arrival:'18:55', distance_km:1390, run_days:'Tue,Thu,Sat', stops:['NDLS','LKO','PNBE','BSB'] },
  { schedule_id:8,  train_id:4,  source_code:'NDLS', dest_code:'BSB',  journey_date:'2025-05-07', departure:'06:00', arrival:'18:55', distance_km:1390, run_days:'Tue,Thu,Sat', stops:['NDLS','LKO','PNBE','BSB'] },
  { schedule_id:40, train_id:4,  source_code:'NDLS', dest_code:'BSB',  journey_date:'2025-05-09', departure:'06:00', arrival:'18:55', distance_km:1390, run_days:'Tue,Thu,Sat', stops:['NDLS','LKO','PNBE','BSB'] },
  // 12213 Duronto: CSTM → PUNE → NGP → HYB → SBC
  { schedule_id:9,  train_id:5,  source_code:'CSTM', dest_code:'SBC',  journey_date:'2025-05-05', departure:'23:30', arrival:'14:50', distance_km:1036, run_days:'Mon,Thu',     stops:['CSTM','PUNE','NGP','HYB','SBC'] },
  { schedule_id:10, train_id:5,  source_code:'CSTM', dest_code:'SBC',  journey_date:'2025-05-08', departure:'23:30', arrival:'14:50', distance_km:1036, run_days:'Mon,Thu',     stops:['CSTM','PUNE','NGP','HYB','SBC'] },
  // 12627 Karnataka Express: NDLS → AGC → BPL → NGP → HYB → SBC (Daily)
  { schedule_id:11, train_id:6,  source_code:'NDLS', dest_code:'SBC',  journey_date:'2025-05-05', departure:'22:30', arrival:'06:15', distance_km:2149, run_days:'Daily',       stops:['NDLS','AGC','BPL','NGP','HYB','SBC'] },
  { schedule_id:41, train_id:6,  source_code:'NDLS', dest_code:'SBC',  journey_date:'2025-05-06', departure:'22:30', arrival:'06:15', distance_km:2149, run_days:'Daily',       stops:['NDLS','AGC','BPL','NGP','HYB','SBC'] },
  { schedule_id:42, train_id:6,  source_code:'NDLS', dest_code:'SBC',  journey_date:'2025-05-07', departure:'22:30', arrival:'06:15', distance_km:2149, run_days:'Daily',       stops:['NDLS','AGC','BPL','NGP','HYB','SBC'] },
  { schedule_id:43, train_id:6,  source_code:'NDLS', dest_code:'SBC',  journey_date:'2025-05-08', departure:'22:30', arrival:'06:15', distance_km:2149, run_days:'Daily',       stops:['NDLS','AGC','BPL','NGP','HYB','SBC'] },
  { schedule_id:44, train_id:6,  source_code:'NDLS', dest_code:'SBC',  journey_date:'2025-05-09', departure:'22:30', arrival:'06:15', distance_km:2149, run_days:'Daily',       stops:['NDLS','AGC','BPL','NGP','HYB','SBC'] },
  // 12621 Tamil Nadu Express: NDLS → AGC → BPL → NGP → HYB → MAS (Daily)
  { schedule_id:12, train_id:7,  source_code:'NDLS', dest_code:'MAS',  journey_date:'2025-05-05', departure:'22:30', arrival:'07:40', distance_km:2194, run_days:'Daily',       stops:['NDLS','AGC','BPL','NGP','HYB','MAS'] },
  { schedule_id:45, train_id:7,  source_code:'NDLS', dest_code:'MAS',  journey_date:'2025-05-06', departure:'22:30', arrival:'07:40', distance_km:2194, run_days:'Daily',       stops:['NDLS','AGC','BPL','NGP','HYB','MAS'] },
  { schedule_id:46, train_id:7,  source_code:'NDLS', dest_code:'MAS',  journey_date:'2025-05-07', departure:'22:30', arrival:'07:40', distance_km:2194, run_days:'Daily',       stops:['NDLS','AGC','BPL','NGP','HYB','MAS'] },
  { schedule_id:47, train_id:7,  source_code:'NDLS', dest_code:'MAS',  journey_date:'2025-05-08', departure:'22:30', arrival:'07:40', distance_km:2194, run_days:'Daily',       stops:['NDLS','AGC','BPL','NGP','HYB','MAS'] },
  // 12027 Chennai Shatabdi: MAS → CBE → MYS → SBC (Daily)
  { schedule_id:13, train_id:8,  source_code:'MAS',  dest_code:'SBC',  journey_date:'2025-05-05', departure:'06:00', arrival:'14:50', distance_km:739,  run_days:'Daily',       stops:['MAS','CBE','MYS','SBC'] },
  { schedule_id:48, train_id:8,  source_code:'MAS',  dest_code:'SBC',  journey_date:'2025-05-06', departure:'06:00', arrival:'14:50', distance_km:739,  run_days:'Daily',       stops:['MAS','CBE','MYS','SBC'] },
  { schedule_id:14, train_id:8,  source_code:'MAS',  dest_code:'SBC',  journey_date:'2025-05-07', departure:'06:00', arrival:'14:50', distance_km:739,  run_days:'Daily',       stops:['MAS','CBE','MYS','SBC'] },
  { schedule_id:49, train_id:8,  source_code:'MAS',  dest_code:'SBC',  journey_date:'2025-05-08', departure:'06:00', arrival:'14:50', distance_km:739,  run_days:'Daily',       stops:['MAS','CBE','MYS','SBC'] },
  // 12123 Deccan Queen: CSTM → PUNE (Daily)
  { schedule_id:15, train_id:9,  source_code:'CSTM', dest_code:'PUNE', journey_date:'2025-05-05', departure:'17:10', arrival:'20:25', distance_km:191,  run_days:'Daily',       stops:['CSTM','PUNE'] },
  { schedule_id:50, train_id:9,  source_code:'CSTM', dest_code:'PUNE', journey_date:'2025-05-06', departure:'17:10', arrival:'20:25', distance_km:191,  run_days:'Daily',       stops:['CSTM','PUNE'] },
  { schedule_id:16, train_id:9,  source_code:'CSTM', dest_code:'PUNE', journey_date:'2025-05-07', departure:'17:10', arrival:'20:25', distance_km:191,  run_days:'Daily',       stops:['CSTM','PUNE'] },
  { schedule_id:51, train_id:9,  source_code:'CSTM', dest_code:'PUNE', journey_date:'2025-05-08', departure:'17:10', arrival:'20:25', distance_km:191,  run_days:'Daily',       stops:['CSTM','PUNE'] },
  // 12009 Mumbai–Ahmedabad Shatabdi: BCT → ST → ADI (Daily)
  { schedule_id:17, train_id:10, source_code:'BCT',  dest_code:'ADI',  journey_date:'2025-05-05', departure:'06:25', arrival:'12:05', distance_km:492,  run_days:'Daily',       stops:['BCT','ST','ADI'] },
  { schedule_id:18, train_id:10, source_code:'BCT',  dest_code:'ADI',  journey_date:'2025-05-06', departure:'06:25', arrival:'12:05', distance_km:492,  run_days:'Daily',       stops:['BCT','ST','ADI'] },
  { schedule_id:52, train_id:10, source_code:'BCT',  dest_code:'ADI',  journey_date:'2025-05-07', departure:'06:25', arrival:'12:05', distance_km:492,  run_days:'Daily',       stops:['BCT','ST','ADI'] },
  { schedule_id:53, train_id:10, source_code:'BCT',  dest_code:'ADI',  journey_date:'2025-05-08', departure:'06:25', arrival:'12:05', distance_km:492,  run_days:'Daily',       stops:['BCT','ST','ADI'] },
  // 12049 Gatimaan Express: NDLS → AGC (Daily)
  { schedule_id:19, train_id:11, source_code:'NDLS', dest_code:'AGC',  journey_date:'2025-05-05', departure:'08:10', arrival:'09:50', distance_km:188,  run_days:'Daily',       stops:['NDLS','AGC'] },
  { schedule_id:54, train_id:11, source_code:'NDLS', dest_code:'AGC',  journey_date:'2025-05-06', departure:'08:10', arrival:'09:50', distance_km:188,  run_days:'Daily',       stops:['NDLS','AGC'] },
  { schedule_id:55, train_id:11, source_code:'NDLS', dest_code:'AGC',  journey_date:'2025-05-07', departure:'08:10', arrival:'09:50', distance_km:188,  run_days:'Daily',       stops:['NDLS','AGC'] },
  { schedule_id:56, train_id:11, source_code:'NDLS', dest_code:'AGC',  journey_date:'2025-05-08', departure:'08:10', arrival:'09:50', distance_km:188,  run_days:'Daily',       stops:['NDLS','AGC'] },
  // 12269 Chennai Duronto: NDLS → BPL → NGP → HYB → MAS
  { schedule_id:20, train_id:12, source_code:'NDLS', dest_code:'MAS',  journey_date:'2025-05-05', departure:'15:55', arrival:'20:00', distance_km:2194, run_days:'Mon,Wed,Fri', stops:['NDLS','BPL','NGP','HYB','MAS'] },
  { schedule_id:57, train_id:12, source_code:'NDLS', dest_code:'MAS',  journey_date:'2025-05-07', departure:'15:55', arrival:'20:00', distance_km:2194, run_days:'Mon,Wed,Fri', stops:['NDLS','BPL','NGP','HYB','MAS'] },
  // 12165 LTT Mysuru Express: CSTM → PUNE → HYB → SBC → MYS
  { schedule_id:21, train_id:13, source_code:'CSTM', dest_code:'MYS',  journey_date:'2025-05-05', departure:'21:40', arrival:'23:55', distance_km:1249, run_days:'Tue,Fri',     stops:['CSTM','PUNE','HYB','SBC','MYS'] },
  { schedule_id:58, train_id:13, source_code:'CSTM', dest_code:'MYS',  journey_date:'2025-05-06', departure:'21:40', arrival:'23:55', distance_km:1249, run_days:'Tue,Fri',     stops:['CSTM','PUNE','HYB','SBC','MYS'] },
  // 12615 Grand Trunk Express: NDLS → BPL → NGP → MAS (Daily)
  { schedule_id:22, train_id:14, source_code:'NDLS', dest_code:'MAS',  journey_date:'2025-05-05', departure:'18:10', arrival:'13:15', distance_km:2194, run_days:'Daily',       stops:['NDLS','AGC','BPL','NGP','HYB','MAS'] },
  { schedule_id:59, train_id:14, source_code:'NDLS', dest_code:'MAS',  journey_date:'2025-05-06', departure:'18:10', arrival:'13:15', distance_km:2194, run_days:'Daily',       stops:['NDLS','AGC','BPL','NGP','HYB','MAS'] },
  { schedule_id:60, train_id:14, source_code:'NDLS', dest_code:'MAS',  journey_date:'2025-05-07', departure:'18:10', arrival:'13:15', distance_km:2194, run_days:'Daily',       stops:['NDLS','AGC','BPL','NGP','HYB','MAS'] },
  { schedule_id:61, train_id:14, source_code:'NDLS', dest_code:'MAS',  journey_date:'2025-05-08', departure:'18:10', arrival:'13:15', distance_km:2194, run_days:'Daily',       stops:['NDLS','AGC','BPL','NGP','HYB','MAS'] },
  // Howrah Rajdhani: extra dates
  { schedule_id:62, train_id:1,  source_code:'HWH',  dest_code:'NDLS', journey_date:'2025-05-06', departure:'16:50', arrival:'10:05', distance_km:1441, run_days:'Daily',       stops:['HWH','PNBE','BSB','LKO','NDLS'] },
  { schedule_id:63, train_id:1,  source_code:'HWH',  dest_code:'NDLS', journey_date:'2025-05-08', departure:'16:50', arrival:'10:05', distance_km:1441, run_days:'Daily',       stops:['HWH','PNBE','BSB','LKO','NDLS'] },
  // Mumbai Rajdhani: extra dates
  { schedule_id:64, train_id:2,  source_code:'BCT',  dest_code:'NDLS', journey_date:'2025-05-06', departure:'17:00', arrival:'08:35', distance_km:1386, run_days:'Daily',       stops:['BCT','ST','ADI','JP','NDLS'] },
  { schedule_id:65, train_id:2,  source_code:'BCT',  dest_code:'NDLS', journey_date:'2025-05-08', departure:'17:00', arrival:'08:35', distance_km:1386, run_days:'Daily',       stops:['BCT','ST','ADI','JP','NDLS'] },
  // Bhopal Shatabdi: extra dates
  { schedule_id:66, train_id:3,  source_code:'NDLS', dest_code:'BPL',  journey_date:'2025-05-06', departure:'06:00', arrival:'14:00', distance_km:702,  run_days:'Mon-Sat',     stops:['NDLS','AGC','BPL'] },
  { schedule_id:67, train_id:3,  source_code:'NDLS', dest_code:'BPL',  journey_date:'2025-05-08', departure:'06:00', arrival:'14:00', distance_km:702,  run_days:'Mon-Sat',     stops:['NDLS','AGC','BPL'] },
];

// ── TABLE: Passenger ─────────────────────────────────────────
const PASSENGERS = [
  { passenger_id:1, full_name:'Arjun Sharma',    email:'arjun.sharma@gmail.com',  phone:'9876543210', age:28, gender:'Male',   id_type:'Aadhaar' },
  { passenger_id:2, full_name:'Priya Patel',     email:'priya.patel@gmail.com',   phone:'9845671234', age:24, gender:'Female', id_type:'PAN' },
  { passenger_id:3, full_name:'Rohan Mehta',     email:'rohan.mehta@yahoo.com',   phone:'9765432109', age:35, gender:'Male',   id_type:'Passport' },
  { passenger_id:4, full_name:'Sneha Iyer',      email:'sneha.iyer@hotmail.com',  phone:'9654321098', age:22, gender:'Female', id_type:'Voter ID' },
  { passenger_id:5, full_name:'Vikram Singh',    email:'vikram.singh@gmail.com',  phone:'9543210987', age:45, gender:'Male',   id_type:'Aadhaar' },
  { passenger_id:6, full_name:'Ananya Krishnan', email:'ananya.k@gmail.com',      phone:'9432109876', age:31, gender:'Female', id_type:'Aadhaar' },
];

// ── TABLE: Ticket ─────────────────────────────────────────────
const TICKETS = [
  { ticket_id:1, pnr_number:'4523761890', passenger_id:1, train_id:1,  source_code:'HWH',  dest_code:'NDLS', journey_date:'2025-05-05', coach_class:'2AC', seat_number:'A1-23', fare:2455, status:'Confirmed', booked_at:'2025-04-20T10:30:00' },
  { ticket_id:2, pnr_number:'7834561209', passenger_id:2, train_id:2,  source_code:'BCT',  dest_code:'NDLS', journey_date:'2025-05-05', coach_class:'1AC', seat_number:'H1-05', fare:4875, status:'Confirmed', booked_at:'2025-04-22T14:15:00' },
  { ticket_id:3, pnr_number:'3217654098', passenger_id:3, train_id:5,  source_code:'CSTM', dest_code:'SBC',  journey_date:'2025-05-05', coach_class:'3AC', seat_number:'S3-45', fare:1645, status:'Cancelled', booked_at:'2025-04-25T09:00:00' },
  { ticket_id:4, pnr_number:'6549873021', passenger_id:4, train_id:8,  source_code:'MAS',  dest_code:'SBC',  journey_date:'2025-05-05', coach_class:'SL',  seat_number:'S1-12', fare:485,  status:'Confirmed', booked_at:'2025-04-28T16:00:00' },
  { ticket_id:5, pnr_number:'9012345678', passenger_id:5, train_id:3,  source_code:'NDLS', dest_code:'BPL',  journey_date:'2025-05-05', coach_class:'SL',  seat_number:'S2-30', fare:395,  status:'Confirmed', booked_at:'2025-04-27T11:30:00' },
  { ticket_id:6, pnr_number:'1234567890', passenger_id:6, train_id:9,  source_code:'CSTM', dest_code:'PUNE', journey_date:'2025-05-05', coach_class:'2AC', seat_number:'B2-08', fare:875,  status:'Completed', booked_at:'2025-04-01T08:00:00' },
];

// ── TABLE: Payment ────────────────────────────────────────────
const PAYMENTS = [
  { payment_id:1, ticket_id:1, amount:2455, method:'UPI',         status:'Success',  paid_at:'2025-04-20T10:30:00' },
  { payment_id:2, ticket_id:2, amount:4875, method:'Credit Card', status:'Success',  paid_at:'2025-04-22T14:15:00' },
  { payment_id:3, ticket_id:3, amount:1645, method:'Net Banking', status:'Refunded', paid_at:'2025-04-25T09:00:00' },
  { payment_id:4, ticket_id:4, amount:485,  method:'UPI',         status:'Success',  paid_at:'2025-04-28T16:00:00' },
  { payment_id:5, ticket_id:5, amount:395,  method:'Debit Card',  status:'Success',  paid_at:'2025-04-27T11:30:00' },
  { payment_id:6, ticket_id:6, amount:875,  method:'Wallet',      status:'Success',  paid_at:'2025-04-01T08:00:00' },
];

// ── Admin KPI data ─────────────────────────────────────────────
const ADMIN_STATS = {
  total_revenue:    1148284,
  total_bookings:   9432,
  active_trains:    14,
  total_passengers: 7891,
  on_time_percent:  94.7,
  avg_delay_min:    8,
  co2_saved_tons:   128.4,
  today_passengers: 48392,
};

const LIVE_TRAINS = [
  { train_no:'12301', train_name:'Howrah Rajdhani', from:'HWH', to:'NDLS', current_station:'Allahabad Jn', speed_kmh:128, delay_min:0,  status:'On Time',  eta:'10:05' },
  { train_no:'12951', train_name:'Mumbai Rajdhani', from:'BCT', to:'NDLS', current_station:'Vadodara Jn',  speed_kmh:102, delay_min:8,  status:'Delayed',   eta:'09:15' },
  { train_no:'12213', train_name:'Yesvantpur Duronto',from:'CSTM',to:'SBC',current_station:'Pune Jn',      speed_kmh:110, delay_min:0,  status:'On Time',  eta:'14:50' },
  { train_no:'12627', train_name:'Karnataka Express', from:'NDLS', to:'SBC',current_station:'Nagpur Jn',   speed_kmh:115, delay_min:0,  status:'On Time',  eta:'06:15' },
  { train_no:'12621', train_name:'Tamil Nadu Express',from:'NDLS', to:'MAS', current_station:'Bhopal Jn',  speed_kmh:98,  delay_min:15, status:'Delayed',   eta:'08:20' },
  { train_no:'22439', train_name:'Vande Bharat Exp',  from:'NDLS', to:'BSB', current_station:'Lucknow Jn', speed_kmh:135, delay_min:0,  status:'On Time',  eta:'18:55' },
  { train_no:'12027', train_name:'Chennai Shatabdi',  from:'MAS',  to:'SBC', current_station:'Coimbatore', speed_kmh:88,  delay_min:0,  status:'On Time',  eta:'14:50' },
  { train_no:'12009', train_name:'Ahmedabad Shatabdi',from:'BCT',  to:'ADI', current_station:'Surat',      speed_kmh:95,  delay_min:0,  status:'On Time',  eta:'12:05' },
];

const WEEKLY_REVENUE = [
  { day:'Mon', revenue:142000, bookings:812 },
  { day:'Tue', revenue:118000, bookings:701 },
  { day:'Wed', revenue:165000, bookings:945 },
  { day:'Thu', revenue:131000, bookings:768 },
  { day:'Fri', revenue:192000, bookings:1102 },
  { day:'Sat', revenue:218000, bookings:1247 },
  { day:'Sun', revenue:182000, bookings:1031 },
];

const MAINTENANCE_SCHEDULE = [
  { date:'18 MAY', task:'Brake Inspection', train:'12951 Mumbai Rajdhani', priority:'High' },
  { date:'20 MAY', task:'Wheel Alignment',  train:'12301 Howrah Rajdhani', priority:'Medium' },
  { date:'22 MAY', task:'Engine Overhaul',  train:'12723 Telangana Exp',   priority:'High' },
  { date:'25 MAY', task:'AC Calibration',   train:'22439 Vande Bharat',    priority:'Low' },
];

// ── LocalStorage helpers (simulates DB persistence in demo) ───
const DB = {
  getTickets() {
    const stored = localStorage.getItem('rr_tickets');
    return stored ? JSON.parse(stored) : [...TICKETS];
  },
  saveTickets(tickets) {
    localStorage.setItem('rr_tickets', JSON.stringify(tickets));
  },
  addTicket(ticket) {
    const tickets = DB.getTickets();
    tickets.push(ticket);
    DB.saveTickets(tickets);
    return ticket;
  },
  cancelTicket(pnr) {
    const tickets = DB.getTickets();
    const idx = tickets.findIndex(t => t.pnr_number === pnr);
    if (idx >= 0) {
      tickets[idx].status = 'Cancelled';
      DB.saveTickets(tickets);
      return true;
    }
    return false;
  },
  getCurrentPassenger() {
    const stored = localStorage.getItem('rr_current_passenger');
    return stored ? JSON.parse(stored) : null;
  },
  setCurrentPassenger(passenger) {
    localStorage.setItem('rr_current_passenger', JSON.stringify(passenger));
  },
};

// ── Search function ─────────────────────────────────────────────
// Mirrors: SELECT * FROM Active_Schedules WHERE source=? AND dest=?
// Also handles intermediate stops (BPL→SBC via Karnataka Express)
// and falls back to nearest available date automatically.
function searchTrains(sourceCode, destCode, date) {

  function matchFromSchedules(pool) {
    const results = [];
    const seen = new Set();
    for (const s of pool) {
      const stops = s.stops || [s.source_code, s.dest_code];
      const si = stops.indexOf(sourceCode);
      const di = stops.indexOf(destCode);
      if (si === -1 || di === -1 || si >= di) continue;
      const key = s.train_id + '|' + s.journey_date;
      if (seen.has(key)) continue;
      seen.add(key);

      const train = TRAINS.find(t => t.train_id === s.train_id);
      if (!train) continue;
      const src = STATIONS.find(st => st.station_code === sourceCode) || {};
      const dst = STATIONS.find(st => st.station_code === destCode)   || {};
      const n   = stops.length - 1;
      const fSrc = si / n;
      const fDst = di / n;
      const partialDep = interpolateTime(s.departure, s.arrival, fSrc);
      const partialArr = interpolateTime(s.departure, s.arrival, fDst);
      const partialDist = Math.round(s.distance_km * (fDst - fSrc));

      results.push({
        ...s, ...train,
        source_code: sourceCode, dest_code: destCode,
        departure: partialDep,   arrival: partialArr,
        distance_km: partialDist || s.distance_km,
        source_name: src.station_name || sourceCode,
        dest_name:   dst.station_name || destCode,
        source_city: src.city || sourceCode,
        dest_city:   dst.city || destCode,
        _via: stops.slice(si, di + 1),
        _isIntermediate: si > 0 || di < n,
        _dateFallback: s.journey_date !== date,
        journey_date: date,
        seats_1ac: train.seats_1ac, seats_2ac: train.seats_2ac,
        seats_3ac: train.seats_3ac, seats_sl:  train.seats_sl,
      });
    }
    return results;
  }

  function matchConnections(pool) {
    const connections = [];
    const seen = new Set();
    const train1s = [];
    for (const s of pool) {
      const stops = s.stops || [s.source_code, s.dest_code];
      const si = stops.indexOf(sourceCode);
      if (si !== -1) train1s.push({ s, si, stops });
    }

    for (const t1 of train1s) {
      const { s: s1, si: si1, stops: stops1 } = t1;
      const train1Obj = TRAINS.find(t => t.train_id === s1.train_id);
      if (!train1Obj) continue;

      for (let transferIdx = si1 + 1; transferIdx < stops1.length; transferIdx++) {
        const transferStationCode = stops1[transferIdx];
        for (const s2 of pool) {
          if (s1.train_id === s2.train_id) continue;
          const stops2 = s2.stops || [s2.source_code, s2.dest_code];
          const si2 = stops2.indexOf(transferStationCode);
          const di2 = stops2.indexOf(destCode);

          if (si2 !== -1 && di2 !== -1 && si2 < di2) {
            const key = `${s1.train_id}|${transferStationCode}|${s2.train_id}`;
            if (seen.has(key)) continue;
            seen.add(key);

            const train2Obj = TRAINS.find(t => t.train_id === s2.train_id);
            if (!train2Obj) continue;

            const t1_n = stops1.length - 1;
            const t1_arr = interpolateTime(s1.departure, s1.arrival, transferIdx / t1_n);
            const t1_dep = interpolateTime(s1.departure, s1.arrival, si1 / t1_n);
            const t1_dist = Math.round(s1.distance_km * ((transferIdx - si1) / t1_n));

            const t2_n = stops2.length - 1;
            const t2_dep = interpolateTime(s2.departure, s2.arrival, si2 / t2_n);
            const t2_arr = interpolateTime(s2.departure, s2.arrival, di2 / t2_n);
            const t2_dist = Math.round(s2.distance_km * ((di2 - si2) / t2_n));

            connections.push({
              _isConnection: true,
              source_code: sourceCode, dest_code: destCode,
              departure: t1_dep, arrival: t2_arr,
              distance_km: t1_dist + t2_dist,
              journey_date: s1.journey_date,
              _dateFallback: s1.journey_date !== date,
              train_name: `${train1Obj.train_name} & ${train2Obj.train_name}`,
              train_type: 'Express',
              train_number: `${train1Obj.train_number} / ${train2Obj.train_number}`,
              seats_1ac: Math.min(train1Obj.seats_1ac, train2Obj.seats_1ac),
              seats_2ac: Math.min(train1Obj.seats_2ac, train2Obj.seats_2ac),
              seats_3ac: Math.min(train1Obj.seats_3ac, train2Obj.seats_3ac),
              seats_sl:  Math.min(train1Obj.seats_sl, train2Obj.seats_sl),
              train_id: s1.train_id,
              _train1: { ...train1Obj, departure: t1_dep, arrival: t1_arr, distance_km: t1_dist, source_code: sourceCode, dest_code: transferStationCode },
              _train2: { ...train2Obj, departure: t2_dep, arrival: t2_arr, distance_km: t2_dist, source_code: transferStationCode, dest_code: destCode },
              _transferStation: transferStationCode,
              run_days: 'Connecting Route'
            });
          }
        }
      }
    }
    return connections;
  }

  // Pass 1: exact date direct
  const exactDate = SCHEDULES.filter(s => s.journey_date === date);
  let results = matchFromSchedules(exactDate);
  if (results.length > 0) return results;

  // Pass 2: fallback date direct
  results = matchFromSchedules(SCHEDULES).map(r => ({ ...r, _dateFallback: true }));
  if (results.length > 0) return results;

  // Pass 3: connecting exact date
  results = matchConnections(exactDate);
  if (results.length > 0) return results;

  // Pass 4: connecting fallback date
  return matchConnections(SCHEDULES).map(r => ({ ...r, _dateFallback: true }));
}


// ── Generate PNR ───────────────────────────────────────────────
function generatePNR() {
  return String(Math.floor(Math.random() * 9000000000) + 1000000000);
}

// ── Format helpers ────────────────────────────────────────────
function formatCurrency(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

function formatDuration(dep, arr) {
  const [dh, dm] = dep.split(':').map(Number);
  let [ah, am]   = arr.split(':').map(Number);
  if (ah < dh) ah += 24;
  const totalMin = (ah * 60 + am) - (dh * 60 + dm);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h}h ${m}m`;
}

function getStationName(code) {
  const s = STATIONS.find(st => st.station_code === code);
  return s ? `${s.city} (${s.station_code})` : code;
}

function getTrainTypeBadge(type) {
  const map = {
    'Rajdhani':    'badge-rajdhani',
    'Shatabdi':    'badge-shatabdi',
    'Vande Bharat':'badge-vande',
    'Duronto':     'badge-duronto',
    'Superfast':   'badge-express',
    'Express':     'badge-express',
    'Mail':        'badge-express',
  };
  return map[type] || 'badge-express';
}

// Export for use in other scripts
window.RR = {
  STATIONS, TRAINS, SCHEDULES, TICKETS, PAYMENTS, PASSENGERS,
  ADMIN_STATS, LIVE_TRAINS, WEEKLY_REVENUE, MAINTENANCE_SCHEDULE,
  FARE_TABLE, DB,
  searchTrains, generatePNR, calcFare,
  formatCurrency, formatDuration, getStationName, getTrainTypeBadge,
};
