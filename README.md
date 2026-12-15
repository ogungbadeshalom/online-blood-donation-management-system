

# 🩸 Online Blood Donation Management System (OBDMS)

An **Online Blood Donation Management System (OBDMS)** designed to efficiently manage blood donors, recipients, blood inventory, and donation records.
This system helps hospitals, blood banks, and administrators easily track available blood units and connect donors with recipients in need. Includes full JWT authentication, role-based access control, and email verification.

---

## 🚀 Tech Stack

### Frontend

* **React**
* **Vite**
* **JavaScript**
* **CSS / Tailwind**

### Backend

* **Node.js**
* **Express.js**
* **REST API**
* **Sequelize (ORM)**
* **JWT auth + bcrypt password hashing**

### Database

* **PostgreSQL**

---

## ✨ Features

### 👨‍💼 Admin

* Manage donors and recipients
* Manage blood inventory
* Track blood donations
* View available blood units by blood group
* Approve or reject donation records

### 🧑‍🦱 Donor

* Register as a donor
* View donation history
* Update personal information
* Check eligibility status

### 🧑‍⚕️ Recipient

* Search for available blood by blood group
* Request blood units
* View request status

---

## 📂 Project Structure

```
OBDMS/
│
├── frontend/          # React + Vite frontend
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── backend/           # Express + Node backend
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── config/
│   │   └── utils/       # mailer, error policy
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── README.md
```

---

## 🛠️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/ogungbadeshalom/online-blood-donation-management-system.git
cd online-blood-donation-management-system
```

---

## 🔧 Backend Setup (Express + Node)

### 2️⃣ Navigate to Backend Folder

```bash
cd backend
npm install
```

### 3️⃣ Create Environment Variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

Then edit `.env` (at minimum set `DB_PASSWORD` and a unique `JWT_SECRET`):

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=blood_donation_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=change_me_to_a_long_random_string
```

> **Email verification:** leave `SMTP_*` blank to run without email — the
> verification link is then logged to the server console and returned in the
> registration response (dev convenience). Configure a real SMTP server
> (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`) for production so the
> verification email is sent. See `.env.example` for all options.

---

## 🗄️ PostgreSQL Database Setup

### Option A: Create Database Locally

1. Open PostgreSQL (pgAdmin or terminal)
2. Run:

```sql
CREATE DATABASE blood_donation_db;
```

3. Ensure PostgreSQL is running
4. Tables will be created automatically (or via migrations, if used)

---

### Option B: Restore Database from Google Drive Backup

If you are using a **database backup uploaded to Google Drive**:
sample db: https://drive.google.com/file/d/1wMU1m9d_mM8KQbD4cQxKo8gtojzijtoo/view?usp=sharing

1. Download the `.sql` backup file
2. Restore using terminal:

```bash
psql -U postgres -d blood_donation_db -f blood_donation_db.sql
```
OR 

Create empty database

Right-click → Restore

Select backup.sql

Restore

> Make sure the database `blood_donation_db` already exists before restoring.


---

## ▶️ Start Backend Server

```bash
npm run dev
```

or

```bash
npm start
```

Backend will run on:

```
http://localhost:5000
```

---

## 🎨 Frontend Setup (React + Vite)

### 4️⃣ Navigate to Frontend Folder

```bash
cd frontend
npm install
```

### 5️⃣ Create Frontend Environment

```bash
cp .env.example .env
```

(`VITE_API_URL` is only used for production builds — in dev, Vite proxies `/api` to the backend automatically.)

### 6️⃣ Start Frontend Development Server

```bash
npm run dev
```

Frontend will run on:

```bash
http://localhost:5173
```

---

## 🔗 API & Frontend Connection

In development, Vite proxies all `/api` requests to the backend (see
`frontend/vite.config.js`), so the frontend calls relative paths like
`/api/v1/auth/login`. For production builds, set `VITE_API_URL` in
`frontend/.env` to the backend origin, e.g.:

```env
VITE_API_URL=http://localhost:5000
```

Backend API base: `http://localhost:5000/api/v1` — endpoints include:

* `POST /auth/register` · `POST /auth/login` · `GET /auth/verify/:token` · `GET /auth/me`
* `GET /donors` · `GET /donors/eligible` · `GET /donors/:id` · `PUT /donors/:id` · `GET /donors/:id/history`
* `GET /inventory` · `GET /inventory/stats` · `GET /inventory/expiring` · `POST /inventory` · `PUT /inventory/:id` · `DELETE /inventory/:id`
* `GET /requests` · `POST /requests` · `PUT /requests/:id/approve` · `PUT /requests/:id/reject` · `DELETE /requests/:id`

---

## 🔐 Environment & Security Notes

* Never commit `.env` files to GitHub (both `.env.example` files are the documented templates)
* Use a long random `JWT_SECRET` per deployment
* Passwords are hashed with bcrypt (10 rounds) via Sequelize model hooks
* Error responses never expose internal details in production — logs keep the real message
* Inventory approvals lock the affected unit rows, so concurrent approvals can't oversell stock

---

## ✅ Implemented Features

* JWT authentication (register → login → verified token)
* Role-based access control (donor / recipient / admin), enforced per route
* Email verification (SMTP when configured; dev link fallback otherwise)
* Donor eligibility tracking (`isEligible`, `daysUntilEligible`)
* Blood stock with expiration dates + FIFO stock deduction on approval
* Request approve/reject flow with stock-availability guard

---

## 📌 Future Improvements

* Mobile-friendly UI polish
* Deployment with Docker
* Email notifications for request status changes
* Password reset flow

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repo
2. Create a new branch
3. Commit changes
4. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👤 Author

**Ogungbade Shalom**
Nigeria 🇳🇬
Software Developer | Game Developer

---

