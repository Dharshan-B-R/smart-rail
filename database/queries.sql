-- ============================================================
--  RAIL RADAR — Key Analytical Queries
--  Used by the Admin Dashboard
-- ============================================================

USE RailRadarDB;

-- 1. Total revenue this month
SELECT
    MONTHNAME(p.paid_at) AS month,
    SUM(p.amount)        AS total_revenue,
    COUNT(tk.ticket_id)  AS total_bookings
FROM Payment p
JOIN Ticket tk ON tk.ticket_id = p.ticket_id
WHERE p.status = 'Success'
  AND MONTH(p.paid_at) = MONTH(CURRENT_DATE)
GROUP BY MONTH(p.paid_at);

-- 2. Most popular routes (Top 5)
SELECT
    src.city      AS from_city,
    dst.city      AS to_city,
    COUNT(*)      AS booking_count,
    SUM(tk.fare)  AS revenue
FROM Ticket tk
JOIN Station src ON src.station_id = tk.source_station
JOIN Station dst ON dst.station_id = tk.dest_station
WHERE tk.status IN ('Confirmed','Completed')
GROUP BY tk.source_station, tk.dest_station
ORDER BY booking_count DESC
LIMIT 5;

-- 3. Train-wise seat availability
SELECT
    t.train_number,
    t.train_name,
    t.total_seats_1ac  AS avail_1ac,
    t.total_seats_2ac  AS avail_2ac,
    t.total_seats_3ac  AS avail_3ac,
    t.total_seats_sl   AS avail_sl,
    (t.total_seats_1ac + t.total_seats_2ac + t.total_seats_3ac + t.total_seats_sl) AS total_available
FROM Train t
WHERE t.status = 'Active'
ORDER BY total_available ASC;

-- 4. Daily booking trend (last 30 days)
SELECT
    DATE(booked_at)  AS booking_date,
    COUNT(*)         AS tickets_booked,
    SUM(fare)        AS daily_revenue
FROM Ticket
WHERE booked_at >= DATE_SUB(CURRENT_DATE, INTERVAL 30 DAY)
  AND status IN ('Confirmed','Completed')
GROUP BY DATE(booked_at)
ORDER BY booking_date ASC;

-- 5. Revenue summary per train (uses VIEW)
SELECT * FROM Revenue_Summary ORDER BY total_revenue DESC;

-- 6. Cancellation rate per train
SELECT
    t.train_name,
    COUNT(*) AS total,
    SUM(CASE WHEN tk.status='Cancelled' THEN 1 ELSE 0 END) AS cancelled,
    ROUND(100.0 * SUM(CASE WHEN tk.status='Cancelled' THEN 1 ELSE 0 END) / COUNT(*), 2) AS cancel_rate_pct
FROM Ticket tk
JOIN Train t ON t.train_id = tk.train_id
GROUP BY tk.train_id
ORDER BY cancel_rate_pct DESC;

-- 7. Search trains between two stations (Active_Schedules view)
-- Example: Chennai (MAS) to Bengaluru (SBC) on May 5, 2025
SELECT
    train_number, train_name, train_type,
    source_name, dest_name,
    departure, arrival,
    distance_km,
    total_seats_2ac, total_seats_3ac, total_seats_sl
FROM Active_Schedules
WHERE source_code  = 'MAS'
  AND dest_code    = 'SBC'
  AND journey_date = '2025-05-05';

-- 8. Full booking transaction demo with ACID + locking
--    (Use this in MySQL Workbench to demonstrate)
START TRANSACTION;

    -- PESSIMISTIC LOCK on the train row
    SELECT train_id, total_seats_2ac FROM Train WHERE train_id = 1 FOR UPDATE;

    -- Check seat isn't taken
    SELECT COUNT(*) AS seat_taken
    FROM Ticket
    WHERE train_id='1' AND journey_date='2025-05-05'
      AND coach_class='2AC' AND seat_number='A1-99';

    -- Insert ticket
    INSERT INTO Ticket (pnr_number, passenger_id, train_id, source_station, dest_station,
                        journey_date, coach_class, seat_number, fare, status)
    VALUES ('9999900001', 1, 1,
        (SELECT station_id FROM Station WHERE station_code='HWH'),
        (SELECT station_id FROM Station WHERE station_code='NDLS'),
        '2025-05-05', '2AC', 'A1-99', 2455.00, 'Confirmed');

    -- Insert payment
    INSERT INTO Payment (ticket_id, amount, method, transaction_ref, status, paid_at)
    VALUES (LAST_INSERT_ID(), 2455.00, 'UPI', 'UPI_DEMO_TX_001', 'Success', NOW());

COMMIT;
-- To test ROLLBACK: run ROLLBACK; instead of COMMIT;
