"""RAIL RADAR — Booking Routes (with ACID transaction via stored procedure)"""
from flask import Blueprint, request, jsonify
import db, random, string

bookings_bp = Blueprint("bookings", __name__)


@bookings_bp.route("/bookings", methods=["POST"])
def create_booking():
    """
    POST /api/bookings
    Body: { passenger_id, train_id, source_id, dest_id, journey_date,
            coach_class, seat_number, fare, pay_method }

    Calls sp_book_ticket stored procedure which uses:
      - START TRANSACTION
      - SELECT ... FOR UPDATE  (pessimistic locking)
      - INSERT Ticket + Payment
      - COMMIT / ROLLBACK
    """
    data = request.get_json()
    txn_ref = "TXN" + "".join(random.choices(string.digits, k=16))

    args = [
        data["passenger_id"], data["train_id"],
        data["source_id"],    data["dest_id"],
        data["journey_date"], data["coach_class"],
        data["seat_number"],  float(data["fare"]),
        data["pay_method"],   txn_ref,
        None, None          # OUT: pnr_number, result
    ]
    out = db.call_procedure("sp_book_ticket", args)
    pnr, result = out[10], out[11]

    if result and result.startswith("SUCCESS"):
        return jsonify({"success": True, "pnr": pnr, "message": result}), 201
    else:
        return jsonify({"success": False, "message": result}), 409


@bookings_bp.route("/bookings/<pnr>", methods=["GET"])
def get_booking(pnr):
    """GET /api/bookings/:pnr"""
    ticket = db.query("""
        SELECT tk.*, p.full_name, p.email, p.phone,
               src.station_name AS source_name, src.city AS source_city,
               dst.station_name AS dest_name,   dst.city AS dest_city,
               t.train_name, t.train_number,
               pay.method, pay.status AS pay_status, pay.transaction_ref
        FROM Ticket tk
        JOIN Passenger p   ON p.passenger_id = tk.passenger_id
        JOIN Station src   ON src.station_id = tk.source_station
        JOIN Station dst   ON dst.station_id = tk.dest_station
        JOIN Train t       ON t.train_id     = tk.train_id
        LEFT JOIN Payment pay ON pay.ticket_id = tk.ticket_id
        WHERE tk.pnr_number = %s
    """, (pnr,), fetchone=True)
    if not ticket:
        return jsonify({"error": "PNR not found"}), 404
    return jsonify({"booking": ticket})


@bookings_bp.route("/bookings/<pnr>/cancel", methods=["PUT"])
def cancel_booking(pnr):
    """PUT /api/bookings/:pnr/cancel — triggers trg_after_ticket_cancelled"""
    ticket = db.query(
        "SELECT ticket_id, status FROM Ticket WHERE pnr_number=%s", (pnr,), fetchone=True
    )
    if not ticket:
        return jsonify({"error": "PNR not found"}), 404
    if ticket["status"] == "Cancelled":
        return jsonify({"error": "Ticket already cancelled"}), 400

    db.execute(
        "UPDATE Ticket SET status='Cancelled' WHERE pnr_number=%s", (pnr,)
    )
    return jsonify({"success": True, "message": "Ticket cancelled and refund initiated."})


@bookings_bp.route("/passengers/<int:pid>/bookings")
def passenger_bookings(pid):
    """GET /api/passengers/:id/bookings — My Bookings page"""
    tickets = db.query("""
        SELECT tk.pnr_number, tk.journey_date, tk.coach_class, tk.seat_number,
               tk.fare, tk.status, tk.booked_at,
               t.train_name, t.train_number,
               src.city AS from_city, dst.city AS to_city,
               pay.method, pay.status AS pay_status
        FROM Ticket tk
        JOIN Train t     ON t.train_id     = tk.train_id
        JOIN Station src ON src.station_id = tk.source_station
        JOIN Station dst ON dst.station_id = tk.dest_station
        LEFT JOIN Payment pay ON pay.ticket_id = tk.ticket_id
        WHERE tk.passenger_id = %s
        ORDER BY tk.booked_at DESC
    """, (pid,))
    return jsonify({"bookings": tickets})
