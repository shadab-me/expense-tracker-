# 💼 ExpenseHub

> A **production-ready Expense Management System** built with Node.js, Express, React and Vite — developed in 2 days using AI-assisted tooling (Cursor + Claude AI).

## 🎬 Application Demo

![ExpenseHub Demo](./demo.gif)

---

## ✨ Features

| Feature | Details |
|---------|---------|
| 🔐 JWT Authentication | Secure login & registration, bcrypt password hashing |
| 👥 Role-Based Access | **Manager**: view/approve all expenses · **Employee**: submit & track own |
| 📝 Expense Management | Submit, filter by status/category, paginate |
| 📊 Spending Reports | Donut chart + breakdown by category with ₹ totals |
| ✅ Form Validation | Frontend (Zod + React Hook Form) + Backend validation |
| 💰 Indian Rupee (₹) | All amounts in INR — `Intl.NumberFormat('en-IN')` |
| 🌙 Premium Dark UI | Glassmorphism, smooth animations, fully responsive |

---

## 🔑 Demo Accounts

> All accounts use password: **`password123`**
> Click a demo card on the login page to auto-fill credentials.

| Name | Email | Role |
|------|-------|------|
| Priya Sharma | `manager@demo.com` | **Manager** — can view all & approve/reject |
| Rahul Verma | `employee@demo.com` | Employee — 15 expense records |
| Anjali Mehta | `anjali@demo.com` | Employee — 10 expense records |

---

## 🚀 Running Locally

### Prerequisites: Node.js 18+

```bash
# 1. Backend (port 5001)
cd backend
npm install
npm start

# 2. Frontend (port 5173, new terminal)
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** → click a demo card → **Sign in**

---

## 🌐 Deploying (Free Hosting)

### Step 1 — Push to GitHub

```bash
cd expense-hub
git init
git add .
git commit -m "feat: ExpenseHub initial release"
# Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/expense-hub.git
git push -u origin main
```

### Step 2 — Deploy Backend on [Render](https://render.com) (Free)

1. Go to **render.com** → New → **Web Service**
2. Connect your GitHub repo
3. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add **Environment Variables** in Render dashboard:
   ```
   JWT_SECRET=your_strong_secret_here_change_this
   NODE_ENV=production
   ```
5. Deploy → copy your Render URL (e.g. `https://expensehub-api.onrender.com`)

### Step 3 — Deploy Frontend on [Vercel](https://vercel.com) (Free)

1. Go to **vercel.com** → New Project → Import your GitHub repo
2. Settings:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add **Environment Variable:**
   ```
   VITE_API_URL=https://expensehub-api.onrender.com
   ```
   *(replace with your actual Render URL from Step 2)*
4. Deploy → get your live Vercel URL 🎉

### Step 4 — Allow Frontend on Backend CORS

In Render dashboard → your backend service → **Environment**:
```
FRONTEND_URL=https://your-app.vercel.app
```

---

## 📁 Project Structure

```
expense-hub/
├── backend/
│   ├── config/          # lowdb database initialization + seeding
│   ├── controllers/     # Auth & Expense business logic
│   ├── data/db.json     # File-based database (auto-seeded with demo data)
│   ├── middleware/       # JWT authentication middleware
│   ├── routes/          # Express API routes
│   └── server.js        # Express entry point + CORS
│
└── frontend/
    ├── src/
    │   ├── components/  # Navbar, ExpenseForm, ExpenseTable, ReportChart
    │   ├── context/     # AuthContext — JWT + localStorage session
    │   ├── pages/       # Login, Register, Dashboard
    │   ├── utils/
    │   │   ├── api.js       # Shared Axios instance (env-aware base URL + JWT interceptor)
    │   │   └── currency.js  # INR formatter
    │   └── App.jsx      # Routes + ProtectedRoute
    ├── vercel.json      # Vercel SPA routing config
    └── vite.config.js   # Dev proxy → backend
```

---

## 🌐 API Reference

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| `POST` | `/api/auth/register` | — | Register new user |
| `POST` | `/api/auth/login` | — | Login, returns JWT |
| `GET` | `/api/expenses` | ✅ | List expenses (filter + paginate) |
| `POST` | `/api/expenses` | ✅ | Submit new expense |
| `PUT` | `/api/expenses/:id/status` | ✅ Manager | Approve or Reject |
| `GET` | `/api/expenses/report` | ✅ | Category-wise spending report |

---

## 🛡️ Security

- Passwords hashed with **bcryptjs** (10 salt rounds)
- API protected with **JWT Bearer tokens** (30-day expiry)
- Request interceptor auto-attaches token to all API calls
- Role-based middleware — only managers can update expense status
- Input validated on both client (Zod) and server

---

## 🛠️ Tech Stack

**Backend:** `Node.js` · `Express.js` · `lowdb` · `bcryptjs` · `jsonwebtoken`

**Frontend:** `React 18` · `Vite` · `React Router` · `React Hook Form` · `Zod` · `Recharts` · `Lucide React` · `Tailwind CSS`

---

*Built in 2 days · AI-assisted development with Cursor + Claude AI*
