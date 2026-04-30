-- ============================================================
--  RAIL RADAR — Triggers
--  Run AFTER schema.sql
-- ============================================================

USE RailRadarDB;

DELIMITER $$

-- ============================================================
--  TRIGGER 1: trg_after_ticket_confirmed
--  PURPOSE: When a new Confirmed ticket is inserted,
--           decrement the available seat count for the
--           appropriate class on the train.
--  ACID PROPERTY: Consistency — seat counts never go stale.
-- ============================================================
CREATE TRIGGER trg_after_ticket_confirmed
AFTER INSERT ON Ticket
FOR EACH ROW
BEGIN
    IF NEW.status = 'Confirmed' THEN
        CASE NEW.coach_class
            WHEN '1AC' THEN
                UPDATE Train SET total_seats_1ac = total_seats_1ac - 1
                WHERE train_id = NEW.train_id;
            WHEN '2AC' THEN
                UPDATE Train SET total_seats_2ac = total_seats_2ac - 1
                WHERE train_id = NEW.train_id;
            WHEN '3AC' THEN
                UPDATE Train SET total_seats_3ac = total_seats_3ac - 1
                WHERE train_id = NEW.train_id;
            WHEN 'SL' THEN
                UPDATE Train SET total_seats_sl = total_seats_sl - 1
                WHERE train_id = NEW.train_id;
        END CASE;
    END IF;
END$$

-- ============================================================
--  TRIGGER 2: trg_after_ticket_cancelled
--  PURPOSE: When a ticket's status changes TO 'Cancelled',
--           restore the seat count for that class.
--  ACID PROPERTY: Atomicity — cancellation always restores seat.
-- ============================================================
CREATE TRIGGER trg_after_ticket_cancelled
AFTER UPDATE ON Ticket
FOR EACH ROW
BEGIN
    -- Only fire when status changes FROM non-cancelled TO 'Cancelled'
    IF OLD.status <> 'Cancelled' AND NEW.status = 'Cancelled' THEN
        CASE NEW.coach_class
            WHEN '1AC' THEN
                UPDATE Train SET total_seats_1ac = total_seats_1ac + 1
                WHERE train_id = NEW.train_id;
            WHEN '2AC' THEN
                UPDATE Train SET total_seats_2ac = total_seats_2ac + 1
                WHERE train_id = NEW.train_id;
            WHEN '3AC' THEN
                UPDATE Train SET total_seats_3ac = total_seats_3ac + 1
                WHERE train_id = NEW.train_id;
            WHEN 'SL' THEN
                UPDATE Train SET total_seats_sl = total_seats_sl + 1
                WHERE train_id = NEW.train_id;
        END CASE;
    END IF;
END$$

-- ============================================================
--  TRIGGER 3: trg_prevent_overbooking
--  PURPOSE: BEFORE INSERT, check that seat count for the
--           selected class has not reached zero.
--           Raises an error to abort the transaction.
--  ACID PROPERTY: Consistency — no phantom bookings on full trains.
-- ============================================================
CREATE TRIGGER trg_prevent_overbooking
BEFORE INSERT ON Ticket
FOR EACH ROW
BEGIN
    DECLARE available_seats INT DEFAULT 0;

    IF NEW.status = 'Confirmed' THEN
        CASE NEW.coach_class
            WHEN '1AC' THEN
                SELECT total_seats_1ac INTO available_seats
                FROM Train WHERE train_id = NEW.train_id FOR UPDATE;
            WHEN '2AC' THEN
                SELECT total_seats_2ac INTO available_seats
                FROM Train WHERE train_id = NEW.train_id FOR UPDATE;
            WHEN '3AC' THEN
                SELECT total_seats_3ac INTO available_seats
                FROM Train WHERE train_id = NEW.train_id FOR UPDATE;
            WHEN 'SL' THEN
                SELECT total_seats_sl INTO available_seats
                FROM Train WHERE train_id = NEW.train_id FOR UPDATE;
        END CASE;

        IF available_seats <= 0 THEN
            SIGNAL SQLSTATE '45000'
                SET MESSAGE_TEXT = 'ERROR: No seats available in selected class. Booking aborted.';
        END IF;
    END IF;
END$$

-- ============================================================
--  TRIGGER 4: trg_set_cancelled_timestamp
--  PURPOSE: Automatically stamp the cancelled_at timestamp
--           whenever a ticket is cancelled.
-- ============================================================
CREATE TRIGGER trg_set_cancelled_timestamp
BEFORE UPDATE ON Ticket
FOR EACH ROW
BEGIN
    IF OLD.status <> 'Cancelled' AND NEW.status = 'Cancelled' THEN
        SET NEW.cancelled_at = CURRENT_TIMESTAMP;
    END IF;
END$$

-- ============================================================
--  TRIGGER 5: trg_payment_on_ticket_cancel
--  PURPOSE: When a ticket is cancelled, automatically update
--           the associated Payment status to 'Refunded'.
-- ============================================================
CREATE TRIGGER trg_payment_on_ticket_cancel
AFTER UPDATE ON Ticket
FOR EACH ROW
BEGIN
    IF OLD.status <> 'Cancelled' AND NEW.status = 'Cancelled' THEN
        UPDATE Payment
        SET status = 'Refunded', refunded_at = CURRENT_TIMESTAMP
        WHERE ticket_id = NEW.ticket_id
          AND status    = 'Success';
    END IF;
END$$

DELIMITER ;

-- ============================================================
--  STORED PROCEDURE: sp_book_ticket
--  PURPOSE: Encapsulates the entire booking transaction with
--           PESSIMISTIC LOCKING (SELECT ... FOR UPDATE) to
--           prevent race conditions / double-booking.
--
--  ACID PROPERTIES DEMONSTRATED:
--    Atomicity   — all inserts commit or all rollback
--    Consistency — triggers enforce seat counts
--    Isolation   — FOR UPDATE locks the row from other sessions
--    Durability  — COMMIT persists to disk
-- ============================================================
DELIMITER $$

CREATE PROCEDURE sp_book_ticket (
    IN  p_passenger_id  INT,
    IN  p_train_id      INT,
    IN  p_source_id     INT,
    IN  p_dest_id       INT,
    IN  p_journey_date  DATE,
    IN  p_coach_class   ENUM('1AC','2AC','3AC','SL'),
    IN  p_seat_number   VARCHAR(8),
    IN  p_fare          DECIMAL(8,2),
    IN  p_pay_method    ENUM('UPI','Credit Card','Debit Card','Net Banking','Wallet'),
    IN  p_txn_ref       VARCHAR(40),
    OUT p_pnr           CHAR(10),
    OUT p_result        VARCHAR(255)
)
BEGIN
    DECLARE v_seat_taken INT DEFAULT 0;
    DECLARE v_pnr        CHAR(10);
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        SET p_result = 'FAILED: Transaction rolled back due to an error.';
    END;

    -- Generate a random 10-digit PNR
    SET v_pnr = LPAD(FLOOR(RAND() * 9000000000) + 1000000000, 10, '0');

    START TRANSACTION;

        -- PESSIMISTIC LOCK: Lock the train row so no concurrent booking
        -- can read a stale seat count until this transaction completes.
        SELECT train_id FROM Train
        WHERE train_id = p_train_id FOR UPDATE;

        -- Double-check seat is not already taken (belt-and-suspenders
        -- alongside the UNIQUE constraint and trigger)
        SELECT COUNT(*) INTO v_seat_taken
        FROM Ticket
        WHERE train_id    = p_train_id
          AND journey_date = p_journey_date
          AND coach_class  = p_coach_class
          AND seat_number  = p_seat_number
          AND status      IN ('Confirmed','Waitlisted');

        IF v_seat_taken > 0 THEN
            ROLLBACK;
            SET p_result = 'FAILED: Seat already booked. Please choose another seat.';
            SET p_pnr    = NULL;
        ELSE
            -- Insert ticket (trg_prevent_overbooking fires here)
            INSERT INTO Ticket (
                pnr_number, passenger_id, train_id, source_station,
                dest_station, journey_date, coach_class, seat_number, fare, status
            ) VALUES (
                v_pnr, p_passenger_id, p_train_id, p_source_id,
                p_dest_id, p_journey_date, p_coach_class, p_seat_number, p_fare, 'Confirmed'
            );

            -- Insert payment record
            INSERT INTO Payment (ticket_id, amount, method, transaction_ref, status, paid_at)
            VALUES (LAST_INSERT_ID(), p_fare, p_pay_method, p_txn_ref, 'Success', CURRENT_TIMESTAMP);

        COMMIT;
        SET p_pnr    = v_pnr;
        SET p_result = 'SUCCESS: Ticket booked successfully.';
        END IF;
END$$

DELIMITER ;
