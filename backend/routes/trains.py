"""RAIL RADAR — Train & Schedule Routes"""
from flask import Blueprint, request, jsonify
import db

trains_bp = Blueprint("trains", __name__)


@trains_bp.route("/trains/search")
def search_trains():
    """
    GET /api/trains/search?source=MAS&destination=SBC&date=2025-05-05
    Uses the Active_Schedules VIEW.
    """
    source = request.args.get("source")
    dest   = request.args.get("destination")
    date   = request.args.get("date")
    if not all([source, dest, date]):
        return jsonify({"error": "source, destination, and date are required"}), 400

    sql = """
        SELECT * FROM Active_Schedules
        WHERE source_code  = %s
          AND dest_code    = %s
          AND journey_date = %s
        ORDER BY departure
    """
    results = db.query(sql, (source, dest, date))
    return jsonify({"trains": results, "count": len(results)})


@trains_bp.route("/trains/<int:train_id>")
def get_train(train_id):
    """GET /api/trains/:id — Train details + seat availability"""
    train = db.query(
        "SELECT * FROM Train WHERE train_id = %s", (train_id,), fetchone=True
    )
    if not train:
        return jsonify({"error": "Train not found"}), 404

    booked = db.query("""
        SELECT coach_class, seat_number FROM Ticket
        WHERE train_id = %s AND journey_date = %s
          AND status IN ('Confirmed','Waitlisted')
    """, (train_id, request.args.get("date", "")))

    return jsonify({"train": train, "booked_seats": booked})


@trains_bp.route("/stations")
def get_stations():
    """GET /api/stations — All stations"""
    return jsonify({"stations": db.query("SELECT * FROM Station ORDER BY city")})
