# Full Stack Task Manager (Tasker)

A full stack task management application built with **Next.js** (frontend) and **Express + MongoDB** (backend), featuring secure cookie-based authentication and per-user task isolation.

---

## Tech Stack

**Frontend**
- Next.js (App Router)
- TypeScript
- Axios

**Backend**
- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- JSON Web Tokens (JWT)
- bcrypt

---

## Project Structure

```
root/
├── client/         # Next.js frontend
└── server/         # Express backend
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB instance (local or Atlas)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/V4vamp/full-stack-test
cd full-stack-test
```

2. Install dependencies for both client and server:

```bash
cd client && npm install
cd ../server && npm install
```

3. Set up environment variables:

**`server/.env`**
```env
PORT=5000
MONGO_URI=*********
JWT_SECRET_KEY=****************
```

**`client/.env`**
```env
NEXT_PUBLIC_URL=http://localhost:5000
```

### Running the App

To run both frontend and backend concurrently from the root:

```bash
npm install concurrently --save-dev
npm run dev
```

Or individually:

```bash
# Frontend (port 3000)
cd client && npm run dev

# Backend (port 5000)
cd server && npm run dev
```

---

## Features

### Authentication
- User registration with full name, email, and password validation
- Secure login with `HttpOnly` cookie-based JWT session
- Protected routes via `protectedRoute` middleware
- Logout clears the session cookie

### Tasks
- Create, read, update, and delete tasks
- Tasks are scoped per user — users can only see and manage their own tasks
- Each task supports:
  - Title and description
  - Due date
  - Priority: `low`, `medium`, `high`
  - Status: `to do`, `in progress`, `done`
- Timestamps (`createdAt`, `updatedAt`) on all tasks

---

## Authentication Flow

1. User logs in → server validates credentials and sets an `HttpOnly` JWT cookie
2. All subsequent requests automatically include the cookie via `withCredentials: true` on the Axios instance
3. `protectedRoute` middleware reads `req.cookies.token`, verifies the JWT, and attaches the user to `req.user`
4. On app mount, `useAuth` calls `getUser()` to validate the session server-side and restore auth state
5. If the session is invalid or expired, the user is redirected to `/login`

---

## API Endpoints

### Auth

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Register a new user | No |
| POST | `/auth/login` | Login and set session cookie | No |
| POST | `/auth/logout` | Clear session cookie | No |
| GET | `/auth/user` | Get current authenticated user | Yes |

### Tasks

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/tasks` | Get all tasks for current user | Yes |
| GET | `/tasks/:id` | Get a single task | Yes |
| POST | `/tasks` | Create a new task | Yes |
| PUT | `/tasks/:id` | Update a task | Yes |
| DELETE | `/tasks/:id` | Delete a task | Yes |

---

## Security

- Passwords are hashed with **bcrypt** (10 salt rounds)
- JWT is stored in an **HttpOnly cookie**, inaccessible to JavaScript
- `secure` cookie flag is enabled in production
- All task queries are scoped to the authenticated user's ID, preventing cross-user data access
- Input validation on all auth endpoints