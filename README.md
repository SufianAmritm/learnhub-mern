# LearnHub - MERN Learning Management System

LearnHub is a full stack learning website. Students browse and enroll in courses, instructors create courses and lessons, and admins manage users and see stats.

**Live app:** https://learnhub-puce-two.vercel.app
**GitHub:** https://github.com/SufianAmritm/learnhub-mern

### Demo accounts

| Role | Email | Password |
|---|---|---|
| Instructor | ayesha@learnhub.com | teach123 |
| Instructor | bilal@learnhub.com | teach123 |
| Student | sara@learnhub.com | learn123 |
| Student | usman@learnhub.com | learn123 |

The admin login is given in the submission notes. You can also register a new student or instructor on the Register page.

## Technologies used

- **Frontend:** React (Vite), React Router, Axios, Bootstrap
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Security:** JWT login, Bcrypt password hashing, role-based access, secrets kept in `.env`

## Features

- Pages: Home, Courses (with search), Course Detail, Login, Register, and one dashboard per role
- **Student:** browse courses, enroll, see "My courses", update progress
- **Instructor:** add, edit and delete own courses, add and delete lessons
- **Admin:** see stats (users, courses, enrollments), change user roles, delete users, manage all courses
- Protected pages: logged-out users go to Login, wrong role sees "Access denied"
- Clear error messages for wrong input, failed requests and server down

## Folder structure

```
final-project/
  backend/
    config/        database connection
    models/        User, Course, Enrollment
    controllers/   code for each API
    routes/        API routes
    middleware/    login check (JWT), role check, error handler
    server.js      starts the server
    createAdmin.js makes the first admin account
  frontend/
    src/components/  Navbar, CourseCard, CourseForm, ProtectedRoute ...
    src/pages/       Home, Courses, CourseDetail, Login, Register, dashboards
    src/services/    api.js (Axios setup)
    src/routes/      AppRoutes.jsx (React Router)
    src/context/     AuthContext.jsx (logged-in user)
```

## What you need first (only one time)

1. **Node.js** (LTS) from https://nodejs.org
2. **MongoDB Community Server** from https://www.mongodb.com/try/download/community (keep "Install MongoD as a Service" ticked), or a free MongoDB Atlas database.

How to open a terminal in a folder:
- **Windows:** open the folder, click the address bar, type `cmd`, press Enter.
- **Mac:** right-click the folder and choose **New Terminal at Folder**.

## Setup

1. Go into the `backend` folder. Make a copy of `.env.example` and name the copy `.env`.
2. Open `.env` in Notepad and fill in:
   - `JWT_SECRET`: any long random text (for example 40 random letters and numbers)
   - `ADMIN_PASSWORD`: the password you want for the admin account
   - Change `MONGO_URI` only if you use MongoDB Atlas.
3. Open a terminal in the `final-project` folder and run:
   ```
   npm run build
   ```
   This installs everything and builds the website (takes a few minutes the first time).
4. Create the admin account (one time):
   ```
   npm run create-admin
   ```
5. Start the app:
   ```
   npm start
   ```
6. Open http://localhost:5000 in your browser.

Log in as admin with `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env`. Students and instructors can sign up on the Register page.

To stop it, press **Ctrl + C** in the terminal.

## Development mode (optional, for editing code)

Use two terminals:
- In `backend`: `npm run dev` (API on port 5000)
- In `frontend`: `npm run dev` (website on http://localhost:5173, auto-refreshes on changes)

## API endpoints

All start with `/api`. 🔒 = needs login token (`Authorization: Bearer <token>`).

| Method | Endpoint | Who |
|---|---|---|
| POST | `/register` | anyone |
| POST | `/login` | anyone |
| GET | `/me` | 🔒 any user |
| GET | `/courses` (`?search=` `&category=`) | anyone |
| GET | `/courses/:id` | anyone |
| POST | `/courses` | 🔒 instructor, admin |
| PUT | `/courses/:id` | 🔒 owner instructor, admin |
| DELETE | `/courses/:id` | 🔒 owner instructor, admin |
| POST | `/courses/:id/lessons` | 🔒 owner instructor, admin |
| DELETE | `/courses/:id/lessons/:lessonId` | 🔒 owner instructor, admin |
| GET | `/courses/manage` | 🔒 instructor (own), admin (all) |
| POST | `/enroll` (body: `{ "courseId": "..." }`) | 🔒 student |
| GET | `/my-courses` | 🔒 student |
| PUT | `/my-courses/:id` (body: `{ "progress": 50 }`) | 🔒 student |
| GET | `/admin/stats` | 🔒 admin |
| GET | `/admin/users` | 🔒 admin |
| PUT | `/admin/users/:id/role` | 🔒 admin |
| DELETE | `/admin/users/:id` | 🔒 admin |

## Deployment

The project is ready for **Vercel** (free Hobby plan) with a **MongoDB Atlas** free database:
- `vercel.json` defines two services: `frontend` (React build) and `backend` (Express from `backend/app.js`). Requests to `/api/...` go to the backend, everything else to the frontend.
- The backend connects to MongoDB on the first request, and creates the admin account from `ADMIN_EMAIL` / `ADMIN_PASSWORD` if it does not exist.

Deploy from your computer with the Vercel CLI (no GitHub connection needed):
1. In the `final-project` folder run `npx vercel login` and log in with your email.
2. Run `npx vercel` and answer the questions (accept the defaults).
3. Add the settings (each command asks for the value):
   ```
   npx vercel env add MONGO_URI production
   npx vercel env add JWT_SECRET production
   npx vercel env add ADMIN_EMAIL production
   npx vercel env add ADMIN_PASSWORD production
   ```
4. Run `npx vercel --prod`. It prints your live link.

It can also run on any Node host as one server: build command `npm run build`, start command `npm start`.

## Common problems

- **"MongoDB connection failed"**: MongoDB is not running. On Windows, open **Services**, find **MongoDB Server**, click **Start**.
- **"JWT_SECRET is missing in .env"**: you did not create `backend/.env` or left `JWT_SECRET` empty.
- **"npm is not recognized"**: install Node.js, then reopen the terminal.
