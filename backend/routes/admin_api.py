"""RAIL RADAR — Admin API Routes"""
from flask import Blueprint, request, jsonify
import db

admin_bp = Blueprint("admin", __name__)


@admin_bp.route("/stats")
def dashboard_stats():
    """GET /api/admin/stats — KPI cards for admin dashboard"""
    revenue = db.query("""
        SELECT COALESCE(SUM(amount),0) AS total_revenue,
               COUNT(*)               AS total_payments
        FROM Payment WHERE status='Success'
    """, fetchone=True)

    passengers = db.query(
        "SELECT COUNT(*) AS total FROM Passenger", fetchone=True
    )
    trains = db.query("""
        SELECT COUNT(*) AS total,
               SUM(status='Active') AS active,
               SUM(status='Cancelled') AS cancelled,
               SUM(status='Maintenance') AS maintenance
        FROM Train
    """, fetchone=True)

    bookings = db.query("""
        SELECT COUNT(*) AS total,
               SUM(status='Confirmed') AS confirmed,
               SUM(status='Cancelled') AS cancelled,
               SUM(status='Completed') AS completed
        FROM Ticket
    """, fetchone=True)

    return jsonify({
        "revenue":    revenue,
        "passengers": passengers,
        "trains":     trains,
        "bookings":   bookings,
    })


@admin_bp.route("/trains", methods=["GET"])
def list_trains():
    trains = db.query("SELECT * FROM Train ORDER BY train_number")
    return jsonify({"trains": trains})


@admin_bp.route("/trains", methods=["POST"])
def add_train():
    d = request.get_json()
    lid = db.execute("""
        INSERT INTO Train (train_number, train_name, train_type,
                           total_seats_1ac, total_seats_2ac,
                           total_seats_3ac, total_seats_sl)
        VALUES (%s,%s,%s,%s,%s,%s,%s)
    """, (d["train_number"], d["train_name"], d["train_type"],
          d.get("seats_1ac",0), d.get("seats_2ac",0),
          d.get("seats_3ac",0), d.get("seats_sl",0)))
    return jsonify({"success": True, "train_id": lid}), 201


@admin_bp.route("/trains/<int:tid>", methods=["PUT"])
def update_train(tid):
    d = request.get_json()
    db.execute(
        "UPDATE Train SET status=%s WHERE train_id=%s", (d["status"], tid)
    )
    return jsonify({"success": True})


@admin_bp.route("/revenue")
def revenue_summary():
    return jsonify({"revenue": db.query("SELECT * FROM Revenue_Summary")})


@admin_bp.route("/stations", methods=["GET"])
def list_stations():
    return jsonify({"stations": db.query("SELECT * FROM Station ORDER BY city")})


@admin_bp.route("/stations", methods=["POST"])
def add_station():
    d = request.get_json()
    lid = db.execute("""
        INSERT INTO Station (station_code, station_name, city, state, zone)
        VALUES (%s,%s,%s,%s,%s)
    """, (d["station_code"], d["station_name"], d["city"], d["state"], d["zone"]))
    return jsonify({"success": True, "station_id": lid}), 201
