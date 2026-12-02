# SmartRail — Project Documentation

## 1. Overview

SmartRail is a train ticket booking system (DBMS project) that demonstrates normalization (BCNF), ACID transactions, triggers, stored procedures, views, and pessimistic locking using **MySQL 8.0 + Python Flask + HTML/CSS/JS**.

---

## 2. Folder Structure

```
SmartRail/
├── index.html, search.html, booking.html, my-bookings.html   # Public pages
├── admin/          # Protected admin portal (login, dashboard, trains, stations, schedules, tickets, reports)
├── js/             # data.js, search.js, booking.js, admin.js, portal.js, admin-auth.js
├── css/            # Stylesheets
├── images/         # Static assets
├── backend/        # Flask API (app.py, db.py, requirements.txt, routes/)
└── database/       # SQL scripts (schema.sql, triggers.sql, seed_data.sql, queries.sql)
```

---

## 3. Database Design

**7 Tables** — all normalized to BCNF:

| Table | Purpose |
|---|---|
| Station | Railway stations (code, name, city, state, zone) |
| Train | Train master data + available seat counts per class (1AC/2AC/3AC/SL) |
| Schedule | Maps trains to stops on a journey date (stop_order, arrival/departure times) |
| Passenger | User profiles (name, email, phone, age, ID proof) |
| Ticket | Core booking record — links passenger → train → source/dest. UNIQUE constraint on (train, date, class, seat) prevents double-booking |
| Payment | One-to-one with Ticket. Stores amount, method, transaction ref, status |
| Admin | Operator accounts with roles (SuperAdmin, StationMaster, etc.) |

**2 Views:**
- `Active_Schedules` — Denormalized view for train search (joins Schedule + Train + Station)
- `Revenue_Summary` — Aggregated bookings & revenue per train for admin analytics

**5 Triggers:**

| Trigger | Action |
|---|---|
| `trg_after_ticket_confirmed` | Decrements seat count on booking |
| `trg_after_ticket_cancelled` | Restores seat count on cancellation |
| `trg_prevent_overbooking` | Aborts INSERT if seats = 0 |
| `trg_set_cancelled_timestamp` | Auto-stamps `cancelled_at` |
| `trg_payment_on_ticket_cancel` | Auto-refunds payment on cancel |

**Stored Procedure — `sp_book_ticket`:**
Wraps the entire booking in one transaction: `START TRANSACTION → SELECT FOR UPDATE (lock) → INSERT Ticket → INSERT Payment → COMMIT/ROLLBACK`.

---

## 4. How the Database Connects to the Website

```
Browser (HTML/JS)  ──fetch()──►  Flask API (localhost:5000)  ──db.py──►  MySQL (SmartRailDB)
```

1. **`.env` file** stores DB credentials (host, port, user, password, database name)
2. **`db.py`** creates a MySQL connection pool (5 connections) on startup using `mysql-connector-python`
3. Three helper functions wrap all DB access:
   - `db.query()` — SELECT queries, returns list of dicts
   - `db.execute()` — INSERT/UPDATE/DELETE, returns lastrowid
   - `db.call_procedure()` — Calls stored procedures, returns OUT params
4. **`app.py`** registers Flask blueprints with CORS enabled for `/api/*`
5. Route handlers call `db.*` helpers, return JSON to the browser

> **Note:** The frontend also works in **offline/demo mode** using `js/data.js` (static data mirroring the DB seed data + localStorage for tickets) — no backend needed for presentations.

---

## 5. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/trains/search?source=&destination=&date=` | Search trains (uses `Active_Schedules` view) |
| GET | `/api/trains/<id>?date=` | Train details + booked seats |
| GET | `/api/stations` | All stations |
| POST | `/api/bookings` | Book ticket (calls `sp_book_ticket`) |
| GET | `/api/bookings/<pnr>` | Lookup by PNR |
| PUT | `/api/bookings/<pnr>/cancel` | Cancel ticket (fires triggers) |
| GET | `/api/passengers/<id>/bookings` | Passenger's booking history |
| GET | `/api/admin/stats` | Dashboard KPIs |
| GET/POST | `/api/admin/trains` | List / add trains |
| PUT | `/api/admin/trains/<id>` | Update train status |
| GET | `/api/admin/revenue` | Revenue summary (uses `Revenue_Summary` view) |
| GET/POST | `/api/admin/stations` | List / add stations |

---

## 6. Admin Portal

The current college-project demo uses a browser-side session check in `admin-auth.js`. This is suitable only for local demonstration and is not production-grade authentication. Do not use real passwords or expose private credentials in the repository.

---

## 7. ACID Properties

| Property | Implementation |
|---|---|
| **Atomicity** | `sp_book_ticket` commits both Ticket + Payment or rolls back both |
| **Consistency** | Triggers keep seat counts accurate; CHECK constraints validate data |
| **Isolation** | `SELECT ... FOR UPDATE` locks the Train row during booking |
| **Durability** | `COMMIT` persists to InnoDB redo log |

---

## 8. How to Run

```bash
# 1. Database setup (run in MySQL)
source database/schema.sql
source database/triggers.sql
source database/seed_data.sql

# 2. Backend setup
cd backend
# Create .env with: DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, SECRET_KEY
pip install -r requirements.txt
python app.py          # Runs on http://localhost:5000

# 3. Open index.html in browser
```
