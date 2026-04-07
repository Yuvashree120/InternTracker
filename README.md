# 🎯 Smart Internship Tracker + Alert System

A full-stack MERN application that helps students find internships, track applications, get deadline alerts, and improve their chances.

---

## 🛠 Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Frontend   | React 18, React Router, Recharts, Axios |
| Backend    | Node.js, Express.js                     |
| Database   | MongoDB + Mongoose                      |
| Auth       | JWT + bcryptjs                          |
| File Upload| Multer (PDF)                            |
| Alerts     | Node-cron + Nodemailer                  |

---

## 📁 Project Structure

```
smart-internship-tracker/
├── client/       ← React frontend (Vite)
└── server/       ← Node + Express backend
```

---

## 🚀 Getting Started

### 1. Clone & Install

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure Environment

Edit `server/.env`:
```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/internship-tracker
JWT_SECRET=your_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
CLIENT_URL=http://localhost:5173
```

> ⚠️ For Gmail, use an **App Password** (not your real password).
> Go to: Google Account → Security → 2-Step Verification → App Passwords

### 3. Seed Sample Data

```bash
cd server
node seed.js
```

This adds 5 sample internships to your MongoDB.

### 4. Run the App

```bash
# Terminal 1 — Backend
cd server
npm run dev

# Terminal 2 — Frontend
cd client
npm run dev
```

Open: http://localhost:5173

---

## 📖 Features

| Feature                   | Status |
|---------------------------|--------|
| JWT Auth (Register/Login) | ✅     |
| User Profile + Skills     | ✅     |
| Internship Listings       | ✅     |
| Search & Filters          | ✅     |
| Bookmark Internships      | ✅     |
| Apply to Internships      | ✅     |
| Kanban Application Board  | ✅     |
| Table View Tracker        | ✅     |
| Resume Upload (PDF)       | ✅     |
| Analytics Dashboard       | ✅     |
| Skill-based Recommendations | ✅   |
| Deadline Alerts (Cron)    | ✅     |
| Inactivity Reminders      | ✅     |
| Email Notifications       | ✅     |
| Application Streak        | ✅     |
| In-app Notifications Bell | ✅     |

---

## 🔌 API Endpoints

### Auth
| Method | Route                | Protected |
|--------|----------------------|-----------|
| POST   | /api/auth/register   | No        |
| POST   | /api/auth/login      | No        |
| GET    | /api/auth/profile    | Yes       |
| PUT    | /api/auth/profile    | Yes       |

### Internships
| Method | Route                              | Protected |
|--------|------------------------------------|-----------|
| GET    | /api/internships                   | Yes       |
| POST   | /api/internships                   | Yes       |
| GET    | /api/internships/bookmarks         | Yes       |
| GET    | /api/internships/recommendations   | Yes       |
| POST   | /api/internships/bookmark/:id      | Yes       |

### Applications
| Method | Route                          | Protected |
|--------|--------------------------------|-----------|
| POST   | /api/applications              | Yes       |
| GET    | /api/applications              | Yes       |
| GET    | /api/applications/analytics    | Yes       |
| PUT    | /api/applications/:id/status   | Yes       |
| DELETE | /api/applications/:id          | Yes       |

### Resumes
| Method | Route                  | Protected |
|--------|------------------------|-----------|
| POST   | /api/resumes/upload    | Yes       |
| GET    | /api/resumes           | Yes       |
| DELETE | /api/resumes/:id       | Yes       |

### Notifications
| Method | Route                          | Protected |
|--------|--------------------------------|-----------|
| GET    | /api/notifications             | Yes       |
| PUT    | /api/notifications/read-all    | Yes       |
| PUT    | /api/notifications/:id/read    | Yes       |

---

## ⏰ Cron Job Schedule

The cron job runs **every day at 8:00 AM** and:
- Sends deadline alerts for internships due in ≤ 3 days
- Sends inactivity reminders if no application in 5 days
- Sends new internship alerts matching user skills

---

## 💡 Tips for Beginners

1. **Start with Auth** — Register, login, and test JWT in Postman first.
2. **Seed the DB** — Run `node seed.js` to populate sample internships.
3. **Add your skills** — Go to Profile page to add skills for recommendations.
4. **Test emails locally** — Use [Mailtrap](https://mailtrap.io) as a safe email sandbox.

---

## 📦 Dependencies

### Server
```
express, mongoose, dotenv, cors, bcryptjs,
jsonwebtoken, multer, nodemailer, node-cron
```

### Client
```
react, react-dom, react-router-dom, axios, recharts
```
