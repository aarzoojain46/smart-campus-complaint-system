# Smart Campus Complaint Management System

## Project overview
A MERN web application where students report campus problems and track them, the administration
manages and assigns them, and maintenance staff resolve them.

## Problem statement
Students often struggle to report hostel, classroom, electricity, Wi-Fi, sanitation and maintenance
issues, and cannot tell whether they have been resolved. This application gives them one central
place to submit complaints, follow progress and communicate with the administration.

## Features and user roles

| Role | What they can do |
|---|---|
| Student | Register, log in, submit complaints (8 categories, 3 priorities), view history, track status, read resolution notes, comment, edit profile |
| Admin | Dashboard statistics and category chart, search/filter/sort/paginate complaints, assign staff, change status, add notes and comments, delete complaints, view students, add/remove staff |
| Staff | Dashboard, assigned complaints, set In Progress or Resolved, progress comments, resolution notes |

Rules enforced by the backend:
- Public registration always creates a student. Staff are added by the admin; the first admin comes from the seed script.
- Students see only their own complaints; staff see only complaints assigned to them.
- Resolving or rejecting a complaint requires resolution notes.
- Staff cannot reopen rejected complaints. Closed complaints must be reopened before reassigning.
- Staff with assigned complaints cannot be deleted.

## Technology stack
- **Frontend:** React, React Router DOM, Axios, Tailwind CSS, Lucide React, Vite
- **Backend:** Node.js, Express, JWT, bcryptjs
- **Database:** MongoDB with Mongoose
- **Testing and tools:** Jest, Supertest, Postman, Git, VS Code

## Folder structure
```
├── backend/
│   ├── config/        database connection
│   ├── controllers/   request handling
│   ├── middleware/    authentication, roles, errors
│   ├── models/        User, Complaint, Comment
│   ├── routes/        URL definitions
│   ├── tests/         API tests
│   ├── utils/         validation, pagination, shared queries
│   ├── app.js         Express app
│   ├── server.js      starts the server
│   └── seed.js        demo data
├── frontend/src/
│   ├── components/    common, layout, dashboard, complaints
│   ├── context/       login state and notifications
│   ├── hooks/         useFetch
│   ├── pages/         auth, student, admin, staff
│   ├── services/      API calls
│   └── utils/
├── postman/           API collection
├── docs/screenshots/
├── scripts/           creates backend/.env
├── setup.bat / setup.sh
└── package.json
```

## Database design

| Collection | Fields |
|---|---|
| users | name, email (unique), password (hashed), role (STUDENT/ADMIN/STAFF), studentId, department, hostel, createdAt, updatedAt |
| complaints | complaintId (unique), title, description, category, priority, status, submittedBy → users, assignedTo → users, resolutionNotes, resolvedAt, createdAt, updatedAt |
| comments | complaint → complaints, user → users, message, createdAt |

Indexes: users (email, role, name); complaints (complaintId, submittedBy + date, assignedTo + status,
status + category + priority, date); comments (complaint + date).

## Architecture
```
React pages → services (Axios) → /api (Vite proxy) → routes → auth and role middleware
            → controllers → Mongoose models → MongoDB
```

## API endpoints
Base URL `http://localhost:5000/api`. Protected routes need `Authorization: Bearer <token>`.

| Method | Path | Who | Purpose |
|---|---|---|---|
| GET | /health | Anyone | Server check |
| POST | /auth/register | Anyone | name, email, password, studentId?, department?, hostel? |
| POST | /auth/login | Anyone | email, password |
| GET / PATCH | /auth/me | Logged in | View or update profile |
| POST | /complaints | Student | title, description, category, priority |
| GET | /complaints/my | Student | Own complaints |
| GET | /complaints | Admin, Staff | All (admin) or assigned (staff) |
| GET | /complaints/:id | Owner, assigned staff, admin | Details |
| PATCH | /complaints/:id/status | Admin, assigned staff | status, resolutionNotes |
| PATCH | /complaints/:id/assign | Admin | staffId (null to unassign) |
| DELETE | /complaints/:id | Admin | Delete complaint and comments |
| GET / POST | /complaints/:id/comments | Owner, assigned staff, admin | Read or add (message) |
| GET | /admin/dashboard | Admin | Statistics |
| GET | /admin/users | Admin | role?, search?, page?, limit? |
| GET | /admin/complaints | Admin | All complaints |
| POST | /admin/staff | Admin | name, email, password, department? |
| DELETE | /admin/staff/:id | Admin | Remove staff |
| GET | /staff/dashboard | Staff | Statistics |
| GET | /staff/assigned-complaints | Staff | Assigned complaints |
| PATCH | /staff/complaints/:id/status | Staff | status, resolutionNotes |

Complaint lists accept `status`, `category`, `priority`, `search` (title, student name, complaint ID),
`sort` (newest, oldest, updated), `page` and `limit` (1-100).

Responses look like `{ "success": true, "data": ..., "pagination": ... }` or
`{ "success": false, "message": "..." }`.

## Prerequisites
- Node.js 22.12 or newer
- MongoDB: a local MongoDB Community Server, or a free MongoDB Atlas cluster
- Git, VS Code, and Postman (optional)

## Installation on Windows (setup.bat)
1. Open the project folder in VS Code.
2. In the terminal run `.\setup.bat`. It installs all dependencies and creates `backend/.env` if missing.
3. Set `MONGO_URI` (below).
4. `npm run seed` to add demo data.
5. `npm run dev`, then open http://localhost:5173

On macOS/Linux run `./setup.sh` instead of step 2.

## Manual installation
```
npm install
npm install --prefix backend
npm install --prefix frontend
copy backend\.env.example backend\.env      (macOS/Linux: cp backend/.env.example backend/.env)
```
Then set `JWT_SECRET` to a long random string and run `npm run seed` and `npm run dev`.

| Script | Purpose |
|---|---|
| npm run dev | Backend and frontend together |
| npm run server / client | One of the two |
| npm run seed | Demo data (safe to repeat) |
| npm test | Backend tests |
| npm run build | Production build of the frontend |

## Environment variables (`backend/.env`)

| Name | Meaning | Default |
|---|---|---|
| PORT | API port | 5000 |
| MONGO_URI | MongoDB connection string | mongodb://127.0.0.1:27017/smart_campus |
| JWT_SECRET | Token signing secret | generated by setup |
| CLIENT_URL | Allowed frontend origin | http://localhost:5173 |
| MONGO_URI_TEST | Optional test database; name must end in `_test` | mongodb://127.0.0.1:27017/smart_campus_test |

Never commit `.env`.

**Local MongoDB:** install MongoDB Community Server (on Windows, install it as a service) and keep the default URI.

**MongoDB Atlas:** create a free cluster and a database user, add your IP under *Network Access*, copy the
"Drivers" connection string and add the database name before the `?`:
`mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/smart_campus?retryWrites=true&w=majority`
Special characters in the password must be URL-encoded.

## Demo credentials (local development only)

| Role | Email | Password |
|---|---|---|
| Admin | admin@campus.test | Admin@123 |
| Student | asha@campus.test | Student@123 |
| Student | rohan@campus.test | Student@123 |
| Staff | ravi@campus.test | Staff@123 |
| Staff | meena@campus.test | Staff@123 |

Do not seed these accounts on a public deployment.

## Screenshots

| | |
|---|---|
| ![Landing](docs/screenshots/01-landing.png) | ![Student dashboard](docs/screenshots/02-student-dashboard.png) |
| ![Admin dashboard](docs/screenshots/03-admin-dashboard.png) | ![All complaints](docs/screenshots/04-all-complaints.png) |
| ![Staff dashboard](docs/screenshots/05-staff-dashboard.png) | ![Complaint details](docs/screenshots/06-complaint-details.png) |

## Testing
- `npm test` runs the API tests. MongoDB must be running. The test database is **erased** on each run.
  With Atlas, set `MONGO_URI_TEST` in `backend/.env`.
- Postman: import `postman/SmartCampus.postman_collection.json`, run `npm run seed` and `npm run dev`,
  then run the folders in order. Login requests save the tokens automatically.

## Known limitations
- No password reset, email verification or notifications.
- No photo or file attachments.
- No login rate limiting.
- The token is kept in localStorage and lasts one day; there are no refresh tokens.
- Lists do not update live; refresh to see other users' changes.
- The staff dropdown shows at most 100 staff.
- `npm audit` reports moderate warnings in the test tool (Jest). They are not part of the running application.
- Tests run with Node's experimental VM modules flag, needed by the MongoDB driver under Jest.
- No deployment configuration.

## Future enhancements
Email notifications, image uploads, status history timeline, password reset, rate limiting,
ratings after resolution, charts over time, deployment guide.

## AI Development Experience – Code0

Record only activities actually carried out with Code0.

| Development Activity | How Code0 Assisted | Independent Verification | Final Outcome |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

Ideas for activities: understanding the architecture, improving a React component, debugging a REST
API, reviewing the Mongoose schemas, adding a test or refactoring.
