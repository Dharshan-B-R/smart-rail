<p align="center">
  <img src="images/hero_train_bg.png" alt="Rail Radar Banner" width="100%" />
</p>

<h1 align="center">🚂 Rail Radar</h1>

<p align="center">
  <strong>A full-stack Indian Railway Ticket Booking & Management System</strong><br/>
  <em>DBMS Course Project — demonstrating Normalization, ACID Transactions, Triggers, Stored Procedures & Pessimistic Locking</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/MySQL-8.0+-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
  <img src="https://img.shields.io/badge/Flask-2.x-000000?style=for-the-badge&logo=flask&logoColor=white" alt="Flask" />
  <img src="https://img.shields.io/badge/Vanilla_JS-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/HTML5-CSS3-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML/CSS" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="MIT License" />
</p>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Database Design](#-database-design)
- [ACID Properties](#-acid-properties)
- [API Endpoints](#-api-endpoints)
- [Getting Started](#-getting-started)
- [Admin Credentials](#-admin-credentials)
- [Author](#-author)

---

## 🌟 Overview

**Rail Radar** is a comprehensive railway ticket booking system built as a DBMS course project. It features a **passenger portal** for searching trains, booking tickets, and checking PNR status, alongside a **secure admin dashboard** for managing trains, schedules, stations, and viewing analytics.

The system demonstrates key database concepts:
- **BCNF Normalization** across 7 tables
- **ACID-compliant transactions** via stored procedures
- **Pessimistic locking** (`SELECT … FOR UPDATE`) to prevent double-booking
- **5 database triggers** for automated seat management and cancellation workflows
- **2 SQL views** for search optimization and revenue analytics
- **1-hop connecting train search** when no direct route exists

> 💡 The frontend works in **standalone demo mode** (no backend needed) using in-memory data and `localStorage` — perfect for presentations.

---

## ✨ Features

### 🎫 Passenger Portal
| Feature | Description |
|---------|-------------|
| **Smart Train Search** | Search by source, destination, date, and class with real-time results |
| **Connecting Trains** | Automatically finds 1-hop transfer routes when no direct train is available |
| **Ticket Booking** | Full booking flow with passenger details, seat selection, and payment |
| **PNR Status Check** | Lookup any PNR — saved bookings or random demo PNRs with simulated status |
| **My Bookings** | View, manage, and cancel existing reservations |
| **Interactive UI** | Train photo hero, animated cards, glassmorphic nav, and micro-animations |

### 🔐 Admin Dashboard
| Feature | Description |
|---------|-------------|
| **Login-protected** | Session-based auth with role-based access (Super Admin / Station Manager) |
| **Dashboard** | Live KPIs — revenue, bookings, active trains, and station count |
| **Manage Trains** | Add/edit trains, toggle Active/Maintenance status, filter by type |
| **Schedules** | View and filter all schedules by train, route, and date |
| **Stations** | Browse station network with zone-level analytics, add new stations |
| **Tickets** | View all booked tickets with search, filter, and CSV export |
| **Reports** | Fleet breakdown, zone distribution, top routes, class occupancy analytics |

---

## 📸 Screenshots

### Passenger Portal — Home
The hero section features a full-screen train photograph with a booking widget overlay.

### Admin Dashboard
Dark-themed command center with live KPIs, fleet status table, and revenue summary.

### Admin Login
Secure, animated login page with credential validation and session management.

> 📝 *To see the app in action, simply open `index.html` in any modern browser — no server setup required for demo mode.*

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Database** | MySQL 8.0+ (InnoDB) |
| **Backend** | Python 3.10+ / Flask 2.x |
| **Frontend** | Vanilla HTML5, CSS3, JavaScript (ES6+) |
| **Auth** | `sessionStorage`-based (frontend) / `bcrypt` (backend) |
| **Styling** | Custom CSS design system — no frameworks |

---

## 📂 Project Structure

```
RailRadar/
│
├── index.html                # 🏠 Home page — hero, search widget, popular routes
├── search.html               # 🔍 Search results — direct + connecting trains
├── booking.html              # 🎫 Booking flow — passenger details, payment
├── my-bookings.html          # 📋 User's ticket history
│
├── admin/                    # 🔐 Protected Admin Portal
│   ├── login.html            #    Login page
│   ├── index.html            #    Dashboard — KPIs, fleet table, revenue
│   ├── trains.html           #    Manage trains — add, filter, toggle status
│   ├── schedules.html        #    Schedule viewer with route filters
│   ├── stations.html         #    Station network — zone stats, add station
│   ├── tickets.html          #    All bookings — search, filter, CSV export
│   └── reports.html          #    Analytics — fleet breakdown, class demand
│
├── js/                       # 📜 JavaScript Modules
│   ├── data.js               #    Core data layer — trains, schedules, stations, search logic
│   ├── portal.js             #    Home page logic — nav, tabs, PNR status
│   ├── search.js             #    Search results rendering
│   ├── booking.js            #    Booking + payment flow
│   ├── admin.js              #    Admin dashboard logic
│   └── admin-auth.js         #    Auth guard — login/logout/session management
│
├── css/                      # 🎨 Stylesheets
│   ├── main.css              #    Design tokens, utilities, global styles
│   ├── portal.css            #    Passenger portal styles
│   └── admin.css             #    Admin dashboard dark theme
│
├── images/                   # 🖼️ Static Assets
│   └── hero_train_bg.png     #    Hero background photograph
│
├── database/                 # 🗄️ SQL Scripts
│   ├── schema.sql            #    Database + 7 tables + 2 views (BCNF)
│   ├── triggers.sql          #    5 triggers + 1 stored procedure
│   ├── seed_data.sql         #    20 stations, 15 trains, 30+ schedules
│   └── queries.sql           #    Sample queries for testing
│
├── backend/                  # 🐍 Flask REST API
│   ├── app.py                #    Flask app entry point
│   ├── db.py                 #    MySQL connection pool + helpers
│   ├── requirements.txt      #    Python dependencies
│   └── routes/               #    API route blueprints
│
├── DOCUMENTATION.md          # 📖 Detailed project documentation
└── README.md                 # 📄 This file
```

---

## 🗄️ Database Design

### ER Diagram (7 Tables — BCNF Normalized)

```mermaid
erDiagram
    Station ||--o{ Schedule : "has stops"
    Train ||--o{ Schedule : "runs on"
    Train ||--o{ Ticket : "booked for"
    Passenger ||--o{ Ticket : "books"
    Station ||--o{ Ticket : "source"
    Station ||--o{ Ticket : "destination"
    Ticket ||--|| Payment : "paid via"

    Station {
        INT station_id PK
        CHAR station_code UK
        VARCHAR station_name
        VARCHAR city
        VARCHAR state
        VARCHAR zone
    }

    Train {
        INT train_id PK
        CHAR train_number UK
        VARCHAR train_name
        ENUM train_type
        INT total_seats_1ac
        INT total_seats_2ac
        INT total_seats_3ac
        INT total_seats_sl
        ENUM status
    }

    Schedule {
        INT schedule_id PK
        INT train_id FK
        INT station_id FK
        TINYINT stop_order
        TIME arrival_time
        TIME departure_time
        DATE journey_date
        INT distance_km
    }

    Passenger {
        INT passenger_id PK
        VARCHAR full_name
        VARCHAR email UK
        CHAR phone
        TINYINT age
        ENUM gender
        ENUM id_type
        VARCHAR id_number
    }

    Ticket {
        INT ticket_id PK
        CHAR pnr_number UK
        INT passenger_id FK
        INT train_id FK
        INT source_station FK
        INT dest_station FK
        DATE journey_date
        ENUM coach_class
        VARCHAR seat_number
        DECIMAL fare
        ENUM status
    }

    Payment {
        INT payment_id PK
        INT ticket_id FK_UK
        DECIMAL amount
        ENUM method
        VARCHAR transaction_ref UK
        ENUM status
    }

    Admin {
        INT admin_id PK
        VARCHAR username UK
        VARCHAR password_hash
        VARCHAR full_name
        ENUM role
    }
```

### Views

| View | Purpose |
|------|---------|
| `Active_Schedules` | Denormalized join of Schedule + Train + Station — powers the search API |
| `Revenue_Summary` | Aggregated booking counts and revenue per train — powers admin analytics |

### Triggers

| # | Trigger | Fires On | Purpose |
|---|---------|----------|---------|
| 1 | `trg_after_ticket_confirmed` | `AFTER INSERT` on Ticket | Decrements seat count for the booked class |
| 2 | `trg_after_ticket_cancelled` | `AFTER UPDATE` on Ticket | Restores seat count on cancellation |
| 3 | `trg_prevent_overbooking` | `BEFORE INSERT` on Ticket | Aborts booking if seats = 0 (raises `SIGNAL`) |
| 4 | `trg_set_cancelled_timestamp` | `BEFORE UPDATE` on Ticket | Auto-stamps `cancelled_at` |
| 5 | `trg_payment_on_ticket_cancel` | `AFTER UPDATE` on Ticket | Sets payment status to `Refunded` |

### Stored Procedure — `sp_book_ticket`

Wraps the entire booking in a single **ACID transaction** with **pessimistic locking**:

```
START TRANSACTION
  → SELECT … FOR UPDATE (lock train row)
  → Validate seat availability
  → INSERT Ticket (triggers fire: overbooking check + seat decrement)
  → INSERT Payment
  → COMMIT / ROLLBACK
```

---

## ⚛️ ACID Properties

| Property | How It's Implemented |
|----------|---------------------|
| **Atomicity** | `sp_book_ticket` commits both Ticket + Payment rows, or rolls back both on failure |
| **Consistency** | Triggers keep seat counts accurate; `CHECK` constraints validate data at the schema level |
| **Isolation** | `SELECT … FOR UPDATE` acquires an exclusive lock on the Train row, blocking concurrent bookings |
| **Durability** | `COMMIT` flushes changes to InnoDB's redo log, surviving crashes |

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/trains/search?source=&destination=&date=` | Search trains (uses `Active_Schedules` view) |
| `GET` | `/api/trains/<id>?date=` | Train details + seat availability |
| `GET` | `/api/stations` | All stations |
| `POST` | `/api/bookings` | Book ticket (calls `sp_book_ticket`) |
| `GET` | `/api/bookings/<pnr>` | Lookup ticket by PNR |
| `PUT` | `/api/bookings/<pnr>/cancel` | Cancel ticket (fires triggers) |
| `GET` | `/api/passengers/<id>/bookings` | Passenger booking history |
| `GET` | `/api/admin/stats` | Dashboard KPIs |
| `GET/POST` | `/api/admin/trains` | List / add trains |
| `PUT` | `/api/admin/trains/<id>` | Update train status |
| `GET` | `/api/admin/revenue` | Revenue summary (uses view) |
| `GET/POST` | `/api/admin/stations` | List / add stations |

---

## 🚀 Getting Started

### Option 1: Demo Mode (No Server Required)

Just open `index.html` in a modern browser — the app works fully client-side with in-memory data.

```bash
# Clone the repository
git clone https://github.com/ritvik-37/RailRadar.git
cd rail-radar

# Open in browser
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

### Option 2: Full Stack with MySQL + Flask

```bash
# 1. Database setup (MySQL 8.0+)
mysql -u root -p < database/schema.sql
mysql -u root -p < database/triggers.sql
mysql -u root -p < database/seed_data.sql

# 2. Backend setup
cd backend
pip install -r requirements.txt

# Create a .env file:
# DB_HOST=localhost
# DB_PORT=3306
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=RailRadarDB
# SECRET_KEY=your_secret_key

python app.py     # Starts Flask on http://localhost:5000

# 3. Open index.html in your browser
```

---

## 🔐 Admin Credentials

Access the admin panel via the **⚙ Admin** button on the portal or navigate to `admin/login.html`.

| Role | Username | Password |
|------|----------|----------|
| Super Admin | `admin` | `railradar@2025` |
| Station Manager | `station_mgr` | `station@123` |

---

## 👤 Author

**Ritvik Raj**

- DBMS Course Project
- Built with ❤️ using MySQL, Flask, and Vanilla JavaScript

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <sub>⭐ If you found this project helpful, consider giving it a star!</sub>
</p>
