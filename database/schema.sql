-- ============================================================
--  RAIL RADAR — RailRadarDB Schema
--  Normalized to BCNF | MySQL 8.0+
--  Author: Rail Radar DBMS Project
-- ============================================================

DROP DATABASE IF EXISTS RailRadarDB;
CREATE DATABASE RailRadarDB
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE RailRadarDB;

-- ============================================================
--  TABLE 1: Station
--  Stores all railway stations in the network.
-- ============================================================
CREATE TABLE Station (
    station_id      INT             AUTO_INCREMENT PRIMARY KEY,
    station_code    CHAR(5)         NOT NULL UNIQUE,          -- e.g., NDLS, CSTM
    station_name    VARCHAR(100)    NOT NULL,
    city            VARCHAR(80)     NOT NULL,
    state           VARCHAR(80)     NOT NULL,
    zone            VARCHAR(50)     NOT NULL,                  -- e.g., Northern, Western
    created_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_station_code CHECK (LENGTH(station_code) BETWEEN 2 AND 5)
);

-- ============================================================
--  TABLE 2: Train
--  Stores train master data. total_seats is updated by triggers.
-- ============================================================
CREATE TABLE Train (
    train_id        INT             AUTO_INCREMENT PRIMARY KEY,
    train_number    CHAR(5)         NOT NULL UNIQUE,           -- 5-digit Indian Railways number
    train_name      VARCHAR(120)    NOT NULL,
    train_type      ENUM('Rajdhani','Shatabdi','Vande Bharat','Duronto','Express','Superfast','Mail') NOT NULL,
    total_seats_1ac INT             NOT NULL DEFAULT 0,        -- First AC seats
    total_seats_2ac INT             NOT NULL DEFAULT 0,        -- Second AC seats
    total_seats_3ac INT             NOT NULL DEFAULT 0,        -- Third AC seats
    total_seats_sl  INT             NOT NULL DEFAULT 0,        -- Sleeper seats
    status          ENUM('Active','Cancelled','Maintenance')   NOT NULL DEFAULT 'Active',
    created_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_seats CHECK (
        total_seats_1ac >= 0 AND total_seats_2ac >= 0 AND
        total_seats_3ac >= 0 AND total_seats_sl  >= 0
    )
);

-- ============================================================
--  TABLE 3: Schedule
--  Maps a train to its stops on a specific journey date.
--  A single (train_id, journey_date) forms one run.
--  stop_order defines the sequence of stations.
-- ============================================================
CREATE TABLE Schedule (
    schedule_id     INT             AUTO_INCREMENT PRIMARY KEY,
    train_id        INT             NOT NULL,
    station_id      INT             NOT NULL,
    stop_order      TINYINT         NOT NULL,                  -- 1 = source, n = destination
    arrival_time    TIME            NULL,                       -- NULL for the first stop
    departure_time  TIME            NULL,                      -- NULL for the last stop
    journey_date    DATE            NOT NULL,
    platform_no     TINYINT         DEFAULT 1,
    distance_km     INT             DEFAULT 0,                  -- Distance from origin
    created_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (train_id)   REFERENCES Train(train_id)   ON DELETE CASCADE,
    FOREIGN KEY (station_id) REFERENCES Station(station_id) ON DELETE RESTRICT,

    -- A train can only be at one stop per stop_order per journey
    UNIQUE KEY uq_schedule_stop (train_id, journey_date, stop_order),
    -- A train cannot be at two different stops at the same time
    UNIQUE KEY uq_schedule_station (train_id, journey_date, station_id),

    CONSTRAINT chk_times CHECK (
        arrival_time IS NOT NULL OR departure_time IS NOT NULL
    )
);

-- ============================================================
--  TABLE 4: Passenger
--  Stores passenger (user) profiles.
-- ============================================================
CREATE TABLE Passenger (
    passenger_id    INT             AUTO_INCREMENT PRIMARY KEY,
    full_name       VARCHAR(120)    NOT NULL,
    email           VARCHAR(150)    NOT NULL UNIQUE,
    phone           CHAR(10)        NOT NULL,
    age             TINYINT UNSIGNED NOT NULL,
    gender          ENUM('Male','Female','Other') NOT NULL,
    id_type         ENUM('Aadhaar','PAN','Passport','Voter ID') NOT NULL DEFAULT 'Aadhaar',
    id_number       VARCHAR(20)     NOT NULL,
    created_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_age  CHECK (age BETWEEN 1 AND 120),
    CONSTRAINT chk_phone CHECK (phone REGEXP '^[6-9][0-9]{9}$')
);

-- ============================================================
--  TABLE 5: Ticket
--  The core booking record. Links a passenger to a specific
--  train schedule (source → destination pair within a Schedule).
-- ============================================================
CREATE TABLE Ticket (
    ticket_id       INT             AUTO_INCREMENT PRIMARY KEY,
    pnr_number      CHAR(10)        NOT NULL UNIQUE,           -- 10-digit PNR
    passenger_id    INT             NOT NULL,
    train_id        INT             NOT NULL,
    source_station  INT             NOT NULL,                   -- FK → Station
    dest_station    INT             NOT NULL,                   -- FK → Station
    journey_date    DATE            NOT NULL,
    coach_class     ENUM('1AC','2AC','3AC','SL') NOT NULL,
    seat_number     VARCHAR(8)      NOT NULL,                   -- e.g., A1-23
    fare            DECIMAL(8,2)    NOT NULL,
    status          ENUM('Confirmed','Waitlisted','Cancelled','Completed') NOT NULL DEFAULT 'Confirmed',
    booked_at       TIMESTAMP       DEFAULT CURRENT_TIMESTAMP,
    cancelled_at    TIMESTAMP       NULL,

    FOREIGN KEY (passenger_id)  REFERENCES Passenger(passenger_id) ON DELETE RESTRICT,
    FOREIGN KEY (train_id)      REFERENCES Train(train_id)         ON DELETE RESTRICT,
    FOREIGN KEY (source_station)REFERENCES Station(station_id)     ON DELETE RESTRICT,
    FOREIGN KEY (dest_station)  REFERENCES Station(station_id)     ON DELETE RESTRICT,

    -- Prevent double booking: same train, date, coach class, seat
    UNIQUE KEY uq_seat_booking (train_id, journey_date, coach_class, seat_number),

    CONSTRAINT chk_fare        CHECK (fare > 0),
    CONSTRAINT chk_stations    CHECK (source_station <> dest_station),
    CONSTRAINT chk_pnr_length  CHECK (LENGTH(pnr_number) = 10)
);

-- ============================================================
--  TABLE 6: Payment
--  One payment record per ticket. Separate for ACID compliance.
-- ============================================================
CREATE TABLE Payment (
    payment_id      INT             AUTO_INCREMENT PRIMARY KEY,
    ticket_id       INT             NOT NULL UNIQUE,           -- 1-to-1 with Ticket
    amount          DECIMAL(8,2)    NOT NULL,
    method          ENUM('UPI','Credit Card','Debit Card','Net Banking','Wallet') NOT NULL,
    transaction_ref VARCHAR(40)     NOT NULL UNIQUE,
    status          ENUM('Success','Failed','Refunded','Pending') NOT NULL DEFAULT 'Pending',
    paid_at         TIMESTAMP       NULL,
    refunded_at     TIMESTAMP       NULL,

    FOREIGN KEY (ticket_id) REFERENCES Ticket(ticket_id) ON DELETE CASCADE,
    CONSTRAINT chk_amount CHECK (amount > 0)
);

-- ============================================================
--  TABLE 7: Admin
--  Railway operator / admin accounts.
-- ============================================================
CREATE TABLE Admin (
    admin_id        INT             AUTO_INCREMENT PRIMARY KEY,
    username        VARCHAR(50)     NOT NULL UNIQUE,
    password_hash   VARCHAR(255)    NOT NULL,
    full_name       VARCHAR(120)    NOT NULL,
    role            ENUM('SuperAdmin','StationMaster','TicketChecker','Analyst') NOT NULL,
    zone            VARCHAR(50)     NULL,                       -- Zone they manage
    last_login      TIMESTAMP       NULL,
    created_at      TIMESTAMP       DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
--  VIEW: Active_Schedules
--  Denormalized view used by the search API.
--  Shows each train's source & destination for a journey date.
-- ============================================================
CREATE VIEW Active_Schedules AS
SELECT
    t.train_id,
    t.train_number,
    t.train_name,
    t.train_type,
    t.status,
    t.total_seats_1ac,
    t.total_seats_2ac,
    t.total_seats_3ac,
    t.total_seats_sl,
    src.station_id   AS source_id,
    src.station_code AS source_code,
    src.station_name AS source_name,
    src.city         AS source_city,
    dst.station_id   AS dest_id,
    dst.station_code AS dest_code,
    dst.station_name AS dest_name,
    dst.city         AS dest_city,
    s_src.departure_time AS departure,
    s_dst.arrival_time   AS arrival,
    s_dst.distance_km - s_src.distance_km AS distance_km,
    s_src.journey_date
FROM Schedule s_src
JOIN Schedule s_dst ON  s_src.train_id    = s_dst.train_id
                    AND s_src.journey_date = s_dst.journey_date
                    AND s_src.stop_order   < s_dst.stop_order
JOIN Train   t   ON t.train_id   = s_src.train_id
JOIN Station src ON src.station_id = s_src.station_id
JOIN Station dst ON dst.station_id = s_dst.station_id
WHERE t.status = 'Active';

-- ============================================================
--  VIEW: Revenue_Summary
--  Used by admin analytics dashboard.
-- ============================================================
CREATE VIEW Revenue_Summary AS
SELECT
    t.train_id,
    t.train_number,
    t.train_name,
    COUNT(tk.ticket_id)             AS total_bookings,
    SUM(CASE WHEN tk.status = 'Confirmed'  THEN 1 ELSE 0 END) AS confirmed,
    SUM(CASE WHEN tk.status = 'Cancelled'  THEN 1 ELSE 0 END) AS cancelled,
    SUM(CASE WHEN tk.status = 'Completed'  THEN 1 ELSE 0 END) AS completed,
    COALESCE(SUM(p.amount), 0)      AS total_revenue,
    COALESCE(SUM(CASE WHEN p.status = 'Refunded' THEN p.amount ELSE 0 END), 0) AS refunded_amount
FROM Train t
LEFT JOIN Ticket  tk ON tk.train_id  = t.train_id
LEFT JOIN Payment p  ON p.ticket_id  = tk.ticket_id
GROUP BY t.train_id, t.train_number, t.train_name;
