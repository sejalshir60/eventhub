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
```

---

## Run Locally

### 1. Backend
```bash
cd server
npm install
cp .env.example .env     # fill in your values
npm run dev              # runs on http://localhost:5000
```

`.env` values needed:
```
MONGO_URI=mongodb+srv://...    # MongoDB Atlas connection string
JWT_SECRET=anylongstring       # any random secret
CLIENT_URL=http://localhost:3000
```

### 2. Frontend
```bash
cd client
npm install
npm start                # runs on http://localhost:3000
```

No `.env` needed for the frontend — it proxies API calls to `localhost:5000` automatically.

---

## Deploy (Free)

### Backend → Render.com

1. Push your project to GitHub
2. Go to [render.com](https://render.com) → New → **Web Service**
3. Connect your GitHub repo
4. Settings:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add Environment Variables:
   - `MONGO_URI` → your Atlas URI
   - `JWT_SECRET` → your secret
   - `CLIENT_URL` → your Vercel frontend URL (after step below)
6. Deploy — you'll get a URL like `https://eventhub-api.onrender.com`

### Frontend → Vercel.com

1. Go to [vercel.com](https://vercel.com) → New Project → import your repo
2. Settings:
   - **Root Directory:** `client`
   - **Build Command:** `npm run build`
   - **Output Directory:** `build`
3. Add Environment Variable:
   - `REACT_APP_API_URL` → your Render backend URL
4. In `client/src/utils/api.js`, change:
   ```js
   baseURL: process.env.REACT_APP_API_URL || '/api'
   ```
5. Deploy — you'll get a URL like `https://eventhub.vercel.app`

> After deploying both, go back to Render and update `CLIENT_URL` to your Vercel URL.

---

## API Reference

| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login → returns JWT |
| GET | `/api/auth/me` | Auth | Get current user |
| GET | `/api/events` | Auth | List all events |
| GET | `/api/events/my` | Organizer | My events |
| GET | `/api/events/:id` | Auth | Event detail |
| POST | `/api/events` | Organizer | Create event |
| PUT | `/api/events/:id` | Organizer | Update event |
| DELETE | `/api/events/:id` | Organizer | Delete event |
| GET | `/api/events/:id/attendees` | Organizer | List attendees |
| POST | `/api/rsvps/:eventId` | Student | RSVP to event |
| DELETE | `/api/rsvps/:eventId` | Student | Cancel RSVP |
| GET | `/api/rsvps/my/list` | Auth | My RSVPs |
| GET | `/api/users/profile` | Auth | Get profile |
| PUT | `/api/users/profile` | Auth | Update name |
| PUT | `/api/users/:id/role` | Admin | Change user role |

---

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

<<<<<<< HEAD
## Resume Description

> **EventHub** — Full-Stack MERN Web Application  
> Built a college event management platform with JWT authentication, role-based access control (Student / Organizer / Admin), real-time RSVP with seat tracking, and an organizer dashboard. Deployed backend on Render and frontend on Vercel.  
> **Stack:** MongoDB · Express.js · React.js · Node.js · JWT · REST API
=======
>>>>>>> ecd01657b5253b53966327f81608d8818af43162
