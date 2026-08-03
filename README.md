# EventHub — MERN Stack Project

A college event management web app built with MongoDB, Express, React, and Node.js.

**Features:** Register/Login (JWT), Browse & filter events, RSVP system with seat tracking, Organizer dashboard, Role-based access (Student / Organizer / Admin)

---

## Project Structure

```
eventhub/
├── server/               ← Express + Node backend
│   ├── index.js
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── .env.example
└── client/               ← React frontend
    ├── src/
    │   ├── pages/
    │   ├── components/
    │   ├── context/
    │   └── utils/
    └── public/



## Tech Stack

| Layer | Technology |
|-------|-----------|
| Database | MongoDB Atlas |
| Backend | Node.js + Express.js |
| Auth | JWT + bcryptjs |
| Frontend | React.js (CRA) |
| HTTP | Axios |
| Routing | React Router v6 |
| Notifications | React Toastify |
| Deployment | Render (backend) + Vercel (frontend) |

---
