-- ============================================================
--  RAIL RADAR — Seed Data (Indian Railways)
--  Run AFTER schema.sql and triggers.sql
-- ============================================================

USE RailRadarDB;

-- ============================================================
--  STATIONS (20 major Indian railway stations)
-- ============================================================
INSERT INTO Station (station_code, station_name, city, state, zone) VALUES
('NDLS', 'New Delhi Railway Station',                    'New Delhi',  'Delhi',           'Northern'),
('CSTM', 'Chhatrapati Shivaji Maharaj Terminus',         'Mumbai',     'Maharashtra',     'Central'),
('HWH',  'Howrah Junction',                              'Kolkata',    'West Bengal',     'Eastern'),
('MAS',  'Chennai Central',                              'Chennai',    'Tamil Nadu',      'Southern'),
('SBC',  'KSR Bengaluru City Junction',                  'Bengaluru',  'Karnataka',       'South Western'),
('HYB',  'Hyderabad Deccan',                             'Hyderabad',  'Telangana',       'South Central'),
('PUNE', 'Pune Junction',                                'Pune',       'Maharashtra',     'Central'),
('ADI',  'Ahmedabad Junction',                           'Ahmedabad',  'Gujarat',         'Western'),
('JP',   'Jaipur Junction',                              'Jaipur',     'Rajasthan',       'North Western'),
('LKO',  'Lucknow Charbagh',                             'Lucknow',    'Uttar Pradesh',   'Northern'),
('NGP',  'Nagpur Junction',                              'Nagpur',     'Maharashtra',     'South East Central'),
('BPL',  'Bhopal Junction',                              'Bhopal',     'Madhya Pradesh',  'West Central'),
('AGC',  'Agra Cantt',                                   'Agra',       'Uttar Pradesh',   'North Central'),
('BSB',  'Varanasi Junction',                            'Varanasi',   'Uttar Pradesh',   'Northern'),
('PNBE', 'Patna Junction',                               'Patna',      'Bihar',           'Eastern'),
('ST',   'Surat Railway Station',                        'Surat',      'Gujarat',         'Western'),
('CBE',  'Coimbatore Junction',                          'Coimbatore', 'Tamil Nadu',      'Southern'),
('ERS',  'Ernakulam Junction',                           'Kochi',      'Kerala',          'Southern'),
('MYS',  'Mysuru Junction',                              'Mysuru',     'Karnataka',       'South Western'),
('BCT',  'Mumbai Central',                               'Mumbai',     'Maharashtra',     'Western');

-- ============================================================
--  TRAINS (15 iconic Indian trains)
-- ============================================================
INSERT INTO Train (train_number, train_name, train_type, total_seats_1ac, total_seats_2ac, total_seats_3ac, total_seats_sl, status) VALUES
('12301', 'Howrah Rajdhani Express',       'Rajdhani',    18, 96,  144,   0, 'Active'),
('12951', 'Mumbai Rajdhani Express',       'Rajdhani',    18, 108, 162,   0, 'Active'),
('12002', 'Bhopal Shatabdi Express',       'Shatabdi',     0,   0,   0, 530, 'Active'),
('22439', 'New Delhi Ranchi Vande Bharat', 'Vande Bharat', 0,  52,   0, 868, 'Active'),
('12213', 'Yesvantpur Duronto Express',    'Duronto',     18,  72, 216, 288, 'Active'),
('12627', 'Karnataka Express',             'Superfast',   18,  72, 288, 432, 'Active'),
('12621', 'Tamil Nadu Express',            'Superfast',   18,  72, 360, 540, 'Active'),
('12027', 'Chennai Shatabdi Express',      'Shatabdi',     0,   0,   0, 650, 'Active'),
('12123', 'Deccan Queen Express',          'Express',      0,  64, 128, 256, 'Active'),
('12009', 'Mumbai Ahmedabad Shatabdi',     'Shatabdi',     0,   0,   0, 780, 'Active'),
('12049', 'Gatimaan Express',              'Shatabdi',     0,  56,   0, 420, 'Active'),
('12269', 'Chennai Duronto Express',       'Duronto',     18,  72, 216,   0, 'Active'),
('12165', 'LTT Mysuru Express',            'Express',      0,  64, 192, 384, 'Active'),
('12615', 'Grand Trunk Express',           'Superfast',   18,  72, 360, 504, 'Active'),
('12723', 'Telangana Express',             'Superfast',   18,  72, 288, 432, 'Maintenance');

-- ============================================================
--  SCHEDULES — Key routes for May 5-9, 2025
-- ============================================================

-- 12301 Howrah Rajdhani: HWH → PNBE → BSB → NDLS (May 5 & 6)
INSERT INTO Schedule (train_id, station_id, stop_order, arrival_time, departure_time, journey_date, platform_no, distance_km) VALUES
(1,(SELECT station_id FROM Station WHERE station_code='HWH'), 1,NULL,'16:50:00','2025-05-05',8,0),
(1,(SELECT station_id FROM Station WHERE station_code='PNBE'),2,'21:35:00','21:50:00','2025-05-05',1,532),
(1,(SELECT station_id FROM Station WHERE station_code='NDLS'),3,'10:05:00',NULL,'2025-05-06',6,1441),
(1,(SELECT station_id FROM Station WHERE station_code='HWH'), 1,NULL,'16:50:00','2025-05-07',8,0),
(1,(SELECT station_id FROM Station WHERE station_code='PNBE'),2,'21:35:00','21:50:00','2025-05-07',1,532),
(1,(SELECT station_id FROM Station WHERE station_code='NDLS'),3,'10:05:00',NULL,'2025-05-08',6,1441);

-- 12951 Mumbai Rajdhani: BCT → ST → ADI → NDLS (May 5 & 7)
INSERT INTO Schedule (train_id, station_id, stop_order, arrival_time, departure_time, journey_date, platform_no, distance_km) VALUES
(2,(SELECT station_id FROM Station WHERE station_code='BCT'),1,NULL,'17:00:00','2025-05-05',1,0),
(2,(SELECT station_id FROM Station WHERE station_code='ST'), 2,'19:30:00','19:32:00','2025-05-05',2,263),
(2,(SELECT station_id FROM Station WHERE station_code='ADI'),3,'22:05:00','22:15:00','2025-05-05',3,492),
(2,(SELECT station_id FROM Station WHERE station_code='NDLS'),4,'08:35:00',NULL,'2025-05-06',16,1386),
(2,(SELECT station_id FROM Station WHERE station_code='BCT'),1,NULL,'17:00:00','2025-05-07',1,0),
(2,(SELECT station_id FROM Station WHERE station_code='ST'), 2,'19:30:00','19:32:00','2025-05-07',2,263),
(2,(SELECT station_id FROM Station WHERE station_code='ADI'),3,'22:05:00','22:15:00','2025-05-07',3,492),
(2,(SELECT station_id FROM Station WHERE station_code='NDLS'),4,'08:35:00',NULL,'2025-05-08',16,1386);

-- 12002 Bhopal Shatabdi: NDLS → AGC → BPL (May 5 & 7)
INSERT INTO Schedule (train_id, station_id, stop_order, arrival_time, departure_time, journey_date, platform_no, distance_km) VALUES
(3,(SELECT station_id FROM Station WHERE station_code='NDLS'),1,NULL,'06:00:00','2025-05-05',1,0),
(3,(SELECT station_id FROM Station WHERE station_code='AGC'), 2,'07:50:00','07:52:00','2025-05-05',2,188),
(3,(SELECT station_id FROM Station WHERE station_code='BPL'), 3,'14:00:00',NULL,'2025-05-05',1,702),
(3,(SELECT station_id FROM Station WHERE station_code='NDLS'),1,NULL,'06:00:00','2025-05-07',1,0),
(3,(SELECT station_id FROM Station WHERE station_code='AGC'), 2,'07:50:00','07:52:00','2025-05-07',2,188),
(3,(SELECT station_id FROM Station WHERE station_code='BPL'), 3,'14:00:00',NULL,'2025-05-07',1,702);

-- 22439 Vande Bharat: NDLS → LKO → PNBE → BSB (May 5 & 8)
INSERT INTO Schedule (train_id, station_id, stop_order, arrival_time, departure_time, journey_date, platform_no, distance_km) VALUES
(4,(SELECT station_id FROM Station WHERE station_code='NDLS'),1,NULL,'06:00:00','2025-05-05',2,0),
(4,(SELECT station_id FROM Station WHERE station_code='LKO'), 2,'10:15:00','10:25:00','2025-05-05',3,497),
(4,(SELECT station_id FROM Station WHERE station_code='PNBE'),3,'15:20:00','15:30:00','2025-05-05',1,997),
(4,(SELECT station_id FROM Station WHERE station_code='BSB'), 4,'18:55:00',NULL,'2025-05-05',4,1390),
(4,(SELECT station_id FROM Station WHERE station_code='NDLS'),1,NULL,'06:00:00','2025-05-08',2,0),
(4,(SELECT station_id FROM Station WHERE station_code='LKO'), 2,'10:15:00','10:25:00','2025-05-08',3,497),
(4,(SELECT station_id FROM Station WHERE station_code='BSB'), 4,'18:55:00',NULL,'2025-05-08',4,1390);

-- 12213 Duronto: CSTM → PUNE → HYB → SBC (May 5 & 8)
INSERT INTO Schedule (train_id, station_id, stop_order, arrival_time, departure_time, journey_date, platform_no, distance_km) VALUES
(5,(SELECT station_id FROM Station WHERE station_code='CSTM'),1,NULL,'23:30:00','2025-05-05',14,0),
(5,(SELECT station_id FROM Station WHERE station_code='PUNE'),2,'02:00:00','02:10:00','2025-05-06',6,191),
(5,(SELECT station_id FROM Station WHERE station_code='HYB'), 3,'08:30:00','08:40:00','2025-05-06',5,714),
(5,(SELECT station_id FROM Station WHERE station_code='SBC'), 4,'14:50:00',NULL,'2025-05-06',7,1036),
(5,(SELECT station_id FROM Station WHERE station_code='CSTM'),1,NULL,'23:30:00','2025-05-08',14,0),
(5,(SELECT station_id FROM Station WHERE station_code='SBC'), 4,'14:50:00',NULL,'2025-05-09',7,1036);

-- 12027 Chennai Shatabdi: MAS → CBE → MYS → SBC (May 5 & 7)
INSERT INTO Schedule (train_id, station_id, stop_order, arrival_time, departure_time, journey_date, platform_no, distance_km) VALUES
(8,(SELECT station_id FROM Station WHERE station_code='MAS'),1,NULL,'06:00:00','2025-05-05',1,0),
(8,(SELECT station_id FROM Station WHERE station_code='CBE'),2,'10:15:00','10:25:00','2025-05-05',2,497),
(8,(SELECT station_id FROM Station WHERE station_code='MYS'),3,'13:40:00','13:50:00','2025-05-05',1,683),
(8,(SELECT station_id FROM Station WHERE station_code='SBC'),4,'14:50:00',NULL,'2025-05-05',4,739),
(8,(SELECT station_id FROM Station WHERE station_code='MAS'),1,NULL,'06:00:00','2025-05-07',1,0),
(8,(SELECT station_id FROM Station WHERE station_code='SBC'),4,'14:50:00',NULL,'2025-05-07',4,739);

-- 12123 Deccan Queen: CSTM → PUNE (May 5 & 7)
INSERT INTO Schedule (train_id, station_id, stop_order, arrival_time, departure_time, journey_date, platform_no, distance_km) VALUES
(9,(SELECT station_id FROM Station WHERE station_code='CSTM'),1,NULL,'17:10:00','2025-05-05',1,0),
(9,(SELECT station_id FROM Station WHERE station_code='PUNE'),2,'20:25:00',NULL,'2025-05-05',3,191),
(9,(SELECT station_id FROM Station WHERE station_code='CSTM'),1,NULL,'17:10:00','2025-05-07',1,0),
(9,(SELECT station_id FROM Station WHERE station_code='PUNE'),2,'20:25:00',NULL,'2025-05-07',3,191);

-- 12009 Mumbai–Ahmedabad Shatabdi: BCT → ST → ADI (May 5 & 6)
INSERT INTO Schedule (train_id, station_id, stop_order, arrival_time, departure_time, journey_date, platform_no, distance_km) VALUES
(10,(SELECT station_id FROM Station WHERE station_code='BCT'),1,NULL,'06:25:00','2025-05-05',3,0),
(10,(SELECT station_id FROM Station WHERE station_code='ST'), 2,'09:05:00','09:07:00','2025-05-05',1,263),
(10,(SELECT station_id FROM Station WHERE station_code='ADI'),3,'12:05:00',NULL,'2025-05-05',2,492),
(10,(SELECT station_id FROM Station WHERE station_code='BCT'),1,NULL,'06:25:00','2025-05-06',3,0),
(10,(SELECT station_id FROM Station WHERE station_code='ADI'),3,'12:05:00',NULL,'2025-05-06',2,492);

-- ============================================================
--  PASSENGERS
-- ============================================================
INSERT INTO Passenger (full_name, email, phone, age, gender, id_type, id_number) VALUES
('Arjun Sharma',    'arjun.sharma@gmail.com',  '9876543210', 28, 'Male',   'Aadhaar', '1234 5678 9012'),
('Priya Patel',     'priya.patel@gmail.com',   '9845671234', 24, 'Female', 'PAN',     'ABCDE1234F'),
('Rohan Mehta',     'rohan.mehta@yahoo.com',   '9765432109', 35, 'Male',   'Passport','J8765432'),
('Sneha Iyer',      'sneha.iyer@hotmail.com',  '9654321098', 22, 'Female', 'Voter ID','ABC1234567'),
('Vikram Singh',    'vikram.singh@gmail.com',  '9543210987', 45, 'Male',   'Aadhaar', '9876 5432 1098'),
('Ananya Krishnan', 'ananya.k@gmail.com',      '9432109876', 31, 'Female', 'Aadhaar', '2345 6789 0123');

-- ============================================================
--  TICKETS & PAYMENTS
-- ============================================================
INSERT INTO Ticket (pnr_number,passenger_id,train_id,source_station,dest_station,journey_date,coach_class,seat_number,fare,status)
VALUES ('4523761890',1,1,(SELECT station_id FROM Station WHERE station_code='HWH'),(SELECT station_id FROM Station WHERE station_code='NDLS'),'2025-05-05','2AC','A1-23',2455.00,'Confirmed');
INSERT INTO Payment(ticket_id,amount,method,transaction_ref,status,paid_at) VALUES(LAST_INSERT_ID(),2455.00,'UPI','UPI20250420001','Success','2025-04-20 10:30:00');

INSERT INTO Ticket (pnr_number,passenger_id,train_id,source_station,dest_station,journey_date,coach_class,seat_number,fare,status)
VALUES ('7834561209',2,2,(SELECT station_id FROM Station WHERE station_code='BCT'),(SELECT station_id FROM Station WHERE station_code='NDLS'),'2025-05-05','1AC','H1-05',4875.00,'Confirmed');
INSERT INTO Payment(ticket_id,amount,method,transaction_ref,status,paid_at) VALUES(LAST_INSERT_ID(),4875.00,'Credit Card','CC20250422002','Success','2025-04-22 14:15:00');

INSERT INTO Ticket (pnr_number,passenger_id,train_id,source_station,dest_station,journey_date,coach_class,seat_number,fare,status)
VALUES ('3217654098',3,5,(SELECT station_id FROM Station WHERE station_code='CSTM'),(SELECT station_id FROM Station WHERE station_code='SBC'),'2025-05-05','3AC','S3-45',1645.00,'Cancelled');
INSERT INTO Payment(ticket_id,amount,method,transaction_ref,status,paid_at) VALUES(LAST_INSERT_ID(),1645.00,'Net Banking','NB20250425003','Refunded','2025-04-25 09:00:00');

INSERT INTO Ticket (pnr_number,passenger_id,train_id,source_station,dest_station,journey_date,coach_class,seat_number,fare,status)
VALUES ('6549873021',4,8,(SELECT station_id FROM Station WHERE station_code='MAS'),(SELECT station_id FROM Station WHERE station_code='SBC'),'2025-05-05','SL','S1-12',485.00,'Confirmed');
INSERT INTO Payment(ticket_id,amount,method,transaction_ref,status,paid_at) VALUES(LAST_INSERT_ID(),485.00,'UPI','UPI20250428004','Success','2025-04-28 16:00:00');

INSERT INTO Ticket (pnr_number,passenger_id,train_id,source_station,dest_station,journey_date,coach_class,seat_number,fare,status)
VALUES ('9012345678',5,3,(SELECT station_id FROM Station WHERE station_code='NDLS'),(SELECT station_id FROM Station WHERE station_code='BPL'),'2025-05-05','SL','S2-30',395.00,'Confirmed');
INSERT INTO Payment(ticket_id,amount,method,transaction_ref,status,paid_at) VALUES(LAST_INSERT_ID(),395.00,'Debit Card','DC20250427005','Success','2025-04-27 11:30:00');

INSERT INTO Ticket (pnr_number,passenger_id,train_id,source_station,dest_station,journey_date,coach_class,seat_number,fare,status)
VALUES ('1234567890',6,9,(SELECT station_id FROM Station WHERE station_code='CSTM'),(SELECT station_id FROM Station WHERE station_code='PUNE'),'2025-05-05','2AC','B2-08',875.00,'Completed');
INSERT INTO Payment(ticket_id,amount,method,transaction_ref,status,paid_at) VALUES(LAST_INSERT_ID(),875.00,'Wallet','WL20250401006','Success','2025-04-01 08:00:00');

-- ============================================================
--  ADMIN USERS
-- ============================================================
INSERT INTO Admin (username, password_hash, full_name, role, zone) VALUES
('superadmin',  SHA2('Admin@1234',256),   'Rajesh Kumar Mishra', 'SuperAdmin',    NULL),
('ndls_master', SHA2('Station@456',256),  'Pradeep Sharma',      'StationMaster', 'Northern'),
('cstm_master', SHA2('Station@789',256),  'Anjali Desai',        'StationMaster', 'Central'),
('analyst_01',  SHA2('Analyst@321',256),  'Ramya Venkatesh',     'Analyst',       NULL);
