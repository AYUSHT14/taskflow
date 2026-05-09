# ⚡ TaskFlow — Team Task Manager

<div align="center">

![TaskFlow Banner](https://img.shields.io/badge/TaskFlow-Team%20Task%20Manager-7c3aed?style=for-the-badge&logo=lightning&logoColor=white)

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Railway](https://img.shields.io/badge/Deploy-Railway-0B0D0E?style=flat-square&logo=railway&logoColor=white)](https://railway.app)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

**A production-ready, full-stack team task management platform with role-based access control, drag-and-drop Kanban boards, and a premium dark glassmorphic UI.**

[🚀 Live Demo](https://taskflow-eight-liard.vercel.app) · [📖 API Docs](#api-endpoints) · [🐛 Report Bug](https://github.com/AYUSHT14/taskflow/issues)

</div>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **Authentication** | JWT-based login/signup with bcrypt password hashing |
| 👥 **Role-Based Access** | Admin (full control) & Member (view + update own tasks) |
| 📁 **Project Management** | Create, edit, delete projects with color accents |
| 👤 **Team Management** | Add/remove members per project, promote/demote roles |
| ✅ **Task Tracking** | Create tasks with title, description, priority, due date, and assignee |
| 🎯 **Kanban Board** | Drag-and-drop tasks between Todo / In Progress / Done |
| 📊 **Dashboard** | Live stats: total tasks, completed, in-progress, overdue |
| 🔥 **Overdue Detection** | Automatically flags tasks past their due date |
| 🎨 **Premium UI** | Dark glassmorphic theme with gradient accents and micro-animations |

---

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB (Atlas) via Mongoose ODM
- **Auth**: JSON Web Tokens (JWT) + bcryptjs
- **Validation**: Manual middleware guards

### Frontend
- **Vanilla HTML5, CSS3, JavaScript** (no build step)
- **Design**: Dark glassmorphism, Inter font, CSS animations
- **Served**: Statically from Express in production

### DevOps
- **Hosting**: Railway
- **Database Hosting**: MongoDB Atlas (free tier)

---

## 📁 Project Structure

```
taskflow/
├── backend/
│   ├── server.js              # Express entry point
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── middleware/
│   │   ├── auth.js            # JWT verification middleware
│   │   └── role.js            # Admin-only guard
│   ├── models/
│   │   ├── User.js            # User schema (name, email, password, role)
│   │   ├── Project.js         # Project schema (name, desc, owner, members)
│   │   └── Task.js            # Task schema (title, status, priority, dueDate)
│   └── routes/
│       ├── auth.js            # POST /register, /login, GET /me
│       ├── projects.js        # Full CRUD + member management
│       ├── tasks.js           # Full CRUD + status patch
│       └── users.js           # GET all users, PUT role
├── frontend/
│   ├── index.html             # Login / Sign Up
│   ├── dashboard.html         # Stats + Recent Tasks + Project Summary
│   ├── projects.html          # All Projects (cards with progress)
│   ├── project-detail.html    # Kanban Board + Member Management
│   ├── tasks.html             # My Tasks (filterable table)
│   ├── users.html             # Team Members (Admin only)
│   ├── css/style.css          # Global dark glassmorphic stylesheet
│   └── js/auth.js             # Shared API utilities
├── .env.example
├── .gitignore
├── package.json
├── railway.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier works)
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/taskflow.git
cd taskflow
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
```bash
cp .env.example .env
```
Edit `.env` with your values:
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/taskflow
JWT_SECRET=your_very_long_random_secret_key
PORT=5000
NODE_ENV=development
```

### 4. Run Locally
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Open **http://localhost:5000** in your browser.

> **Note:** The first user to register automatically becomes **Admin**. All subsequent users become **Members**.

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register new user |
| `POST` | `/api/auth/login` | Public | Login and get JWT |
| `GET` | `/api/auth/me` | Authenticated | Get current user |

### Projects
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/projects` | Authenticated | List accessible projects |
| `POST` | `/api/projects` | **Admin** | Create new project |
| `GET` | `/api/projects/:id` | Member | Get project details |
| `PUT` | `/api/projects/:id` | **Admin** | Update project |
| `DELETE` | `/api/projects/:id` | **Admin** | Delete project + tasks |
| `POST` | `/api/projects/:id/members` | **Admin** | Add member to project |
| `DELETE` | `/api/projects/:id/members/:userId` | **Admin** | Remove member |

### Tasks
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/tasks` | Authenticated | List tasks (with filters) |
| `POST` | `/api/tasks` | **Admin** | Create task |
| `GET` | `/api/tasks/:id` | Authenticated | Get task details |
| `PUT` | `/api/tasks/:id` | Admin / Assignee | Update task |
| `PATCH` | `/api/tasks/:id/status` | Admin / Assignee | Update status only |
| `DELETE` | `/api/tasks/:id` | **Admin** | Delete task |

### Users
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/users` | Authenticated | List all users |
| `PUT` | `/api/users/:id/role` | **Admin** | Change user role |

---

## 🔐 Role-Based Access Control

```
Admin
 ├── Create / Edit / Delete Projects
 ├── Add / Remove Members from Projects
 ├── Create / Edit / Delete Tasks
 ├── Assign Tasks to Members
 ├── View all Projects & Tasks
 └── Promote / Demote user roles

Member
 ├── View Projects they belong to
 ├── View Tasks assigned to them
 └── Update status of their own tasks (drag & drop)
```

---

## ☁️ Deployment on Railway

### Step 1 — MongoDB Atlas
1. Create a free cluster at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Whitelist all IPs (`0.0.0.0/0`) for Railway
3. Copy the connection string

### Step 2 — Deploy to Railway
1. Push your code to GitHub
2. Go to [railway.app](https://railway.app) → **New Project** → **Deploy from GitHub**
3. Select your repository

### Step 3 — Set Environment Variables
In Railway dashboard → **Variables**, add:
```
MONGO_URI    = mongodb+srv://...
JWT_SECRET   = your_secret_key_here
NODE_ENV     = production
```

### Step 4 — Go Live 🎉
Railway auto-detects `railway.json` and deploys. Your live URL will be something like `https://taskflow-production.up.railway.app`

---

## 📸 Screenshots

| Page | Description |
|---|---|
| 🔐 Login / Sign Up | Glassmorphic auth form with tab switching |
| 📊 Dashboard | Live stat cards + recent tasks + project summaries |
| 📁 Projects | Color-coded project cards with progress bars |
| 🎯 Kanban Board | Drag-and-drop task management (Todo / In Progress / Done) |
| 👥 Users | Admin panel to manage roles |

---

## 🧪 Test Credentials (after setup)

Register the first account — it will automatically be **Admin**. Then register a second account as a **Member** to test RBAC.

---

## 📄 License

MIT © 2024 [Ayush Tandon](https://github.com/AYUSHT14)

---

<div align="center">Built with ❤️ using Node.js, Express, MongoDB & Vanilla JS</div>
