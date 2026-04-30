"""
RAIL RADAR — Flask Backend Application
Connect to MySQL RailRadarDB and serve REST API endpoints.

Setup:
  pip install -r requirements.txt
  Create a .env file with your MySQL credentials (see .env.example below)
  python app.py

.env.example:
  DB_HOST=localhost
  DB_PORT=3306
  DB_USER=root
  DB_PASSWORD=your_password
  DB_NAME=RailRadarDB
  SECRET_KEY=railradar_secret_2025
"""

import os
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv

from routes.trains    import trains_bp
from routes.bookings  import bookings_bp
from routes.admin_api import admin_bp

load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY", "railradar_secret_2025")

# Allow cross-origin requests from the frontend (file:// or localhost)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Register route blueprints
app.register_blueprint(trains_bp,   url_prefix="/api")
app.register_blueprint(bookings_bp, url_prefix="/api")
app.register_blueprint(admin_bp,    url_prefix="/api/admin")


@app.route("/")
def index():
    return {"message": "RAIL RADAR API is running.", "version": "1.0.0"}


if __name__ == "__main__":
    print("=" * 55)
    print("  RAIL RADAR Backend Server")
    print("  Running on http://localhost:5000")
    print("=" * 55)
    app.run(debug=True, host="0.0.0.0", port=5000)
