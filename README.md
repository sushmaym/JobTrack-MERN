# JobTrack

JobTrack is a job application management system built with the MERN stack (MongoDB, Express, React, Node.js). Students and job seekers can record applications, update their status, search and filter them, and see progress on a dashboard.

> **Status:** This codebase was generated without being executed in the author's environment. Run the steps below and the API smoke test before relying on it. Test results are recorded in the "Testing" section and must be filled in from actual runs.

## 1. Project name and description
JobTrack - a single-user job tracker. All data is stored in MongoDB and served through a REST API.

## 2. Problem statement
Job seekers apply to many roles across many portals, and status updates arrive by email. Tracking this in spreadsheets or memory leads to missed follow-ups and duplicate applications. JobTrack keeps every application, its status and its details in one place.

## 3. Features
- Dashboard with total, Applied, Interview, Selected and Rejected counts, a status distribution chart and recent applications (all computed in MongoDB).
- Add, view, edit and delete applications (delete asks for confirmation).
- Update status from the details page.
- Search by company name or job role; filter by status and job type; sort by application date.
- Empty states, loading indicators, toast notifications and server-side plus client-side validation.
- Responsive layout with a collapsible sidebar.

## 4. Technology stack
- **Frontend:** React 18, Vite, JavaScript, CSS3, React Router, Axios, Lucide React
- **Backend:** Node.js, Express 4, REST API
- **Database:** MongoDB with Mongoose

## 5. Project architecture
```
Browser (React + Vite, port 5173)
   │  HTTP/JSON via Axios (VITE_API_URL)
   ▼
Express REST API (port 5000)
   routes → controllers → Mongoose model → MongoDB (database "jobtrack")
   centralized error middleware returns {message, errors?}
```

## 6. Folder structure
```
JobTrack-MERN/
├── README.md
├── .gitignore
├── docs/
│   └── CODE0_DEVELOPMENT_LOG.md      # Template for your Code0 activity records
├── backend/
│   ├── package.json
│   ├── .env.example
│   ├── server.js
│   ├── config/db.js
│   ├── models/Application.js
│   ├── controllers/applicationController.js
│   ├── routes/applicationRoutes.js
│   ├── middleware/errorMiddleware.js
│   └── scripts/
│       ├── seed.js                   # Inserts sample data if the collection is empty
│       └── api-smoke-test.mjs        # End-to-end API test against a running server
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    ├── .env.example
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── components/   Layout, Sidebar, Navbar, StatCard, ApplicationTable, ApplicationForm, StatusBadge, Loading, ConfirmDialog
        ├── context/      ToastContext.jsx
        ├── pages/        Dashboard, Applications, AddApplication, ApplicationDetails, EditApplication
        ├── services/     api.js
        └── utils/        format.js
```

## 7. Prerequisites
- Node.js 18.11 or newer (`node -v`)
- npm (ships with Node)
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Visual Studio Code (optional, recommended)

## 8. Installation
```bash
git clone <your-repo-url> JobTrack-MERN
cd JobTrack-MERN

cd backend
npm install
cp .env.example .env          # Windows: copy .env.example .env

cd ../frontend
npm install
cp .env.example .env          # Windows: copy .env.example .env
```

## 9. MongoDB configuration
1. Start MongoDB locally (`mongod`, or the MongoDB Windows/macOS service).
2. The default URI in `backend/.env.example` is `mongodb://127.0.0.1:27017/jobtrack`. The database `jobtrack` is created automatically on the first write.
3. For Atlas, replace `MONGO_URI` in `backend/.env` with your connection string. Do not commit that file.

## 10. Environment variables
**backend/.env**
| Variable | Example | Purpose |
|---|---|---|
| `PORT` | `5000` | API port |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/jobtrack` | MongoDB connection string |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Allowed CORS origin (the frontend) |
| `NODE_ENV` | `development` | Enables stack traces in 500 responses |

**frontend/.env**
| Variable | Example | Purpose |
|---|---|---|
| `VITE_API_URL` | `http://localhost:5000/api` | Backend API base URL |

## 11. Starting the backend
```bash
cd backend
npm run dev          # development (auto-restart)
# or
npm start
```
Expected console output: `MongoDB connected: 127.0.0.1/jobtrack` and `Server listening on port 5000`.

Optional sample data (inserted only when the collection is empty):
```bash
npm run seed
```

## 12. Starting the frontend
```bash
cd frontend
npm run dev
```
Open http://localhost:5173.

## 13. API endpoints
Base URL: `http://localhost:5000/api`

| Method | Path | Description | Success | Errors |
|---|---|---|---|---|
| GET | `/applications` | List applications. Query: `search`, `status`, `jobType`, `sort` (`newest` \| `oldest`) | 200 array | 400 invalid filter |
| GET | `/applications/stats` | Dashboard statistics and 5 most recent applications | 200 object | - |
| GET | `/applications/:id` | Get one application | 200 object | 400 invalid ID, 404 not found |
| POST | `/applications` | Create an application | 201 object | 400 validation |
| PUT | `/applications/:id` | Update an application (partial body allowed) | 200 object | 400 invalid ID/validation, 404 |
| DELETE | `/applications/:id` | Delete an application | 200 `{message}` | 400 invalid ID, 404 |
| GET | `/health` | Health check | 200 `{status:"ok"}` | - |

Application fields: `companyName`*, `jobRole`*, `jobType` (`Full-time`, `Internship`, `Part-time`), `location`, `applicationDate`, `description`, `jobUrl` (http/https), `salary`, `status` (`Applied`, `Interview`, `Selected`, `Rejected`), `createdAt`, `updatedAt`. (*required)

Error body: `{ "message": "...", "errors": { "field": "..." } }` (`errors` appears for validation failures).

Example:
```bash
curl -X POST http://localhost:5000/api/applications \
  -H "Content-Type: application/json" \
  -d '{"companyName":"Acme","jobRole":"Frontend Intern","jobType":"Internship","status":"Applied"}'
```

## 14. Testing
**Automated API smoke test** (requires the backend running on port 5000):
```bash
cd backend
npm run test:api
```
It creates a record, reads it, updates its status, searches, filters, checks the stats, checks invalid IDs and missing records, and deletes the record it created.

**Manual checklist:** add, view, edit, change status, delete, search, filter by status, verify dashboard counts, submit invalid input, refresh the browser and confirm records persist.

### Test results
| Date | Workflow | Result | Notes |
|---|---|---|---|
| _not yet run_ | `npm run test:api` | _to be filled_ | |
| _not yet run_ | Manual UI checklist | _to be filled_ | |

## 15. Screenshots
Screenshots are not included in the repository yet. To add them after running the app:
1. Capture the Dashboard, Applications (with a filter applied), Add Application and Application Details pages.
2. Save them to `docs/screenshots/` as PNG files.
3. Reference them here, for example `![Dashboard](docs/screenshots/dashboard.png)`.

## 16. Code0 AI development experience
The assessment requires the Code0 VS Code extension. The development activities and verification records are in `docs/CODE0_DEVELOPMENT_LOG.md`. That file is a template: fill it in from your own Code0 sessions. Nothing in it has been pre-filled as a claim.

## 17. Code0 development activities
1. Architecture and project structure
2. React component development
3. Express API development
4. MongoDB schema and integration
5. Debugging, refactoring and testing

## 18. Known limitations
- No authentication. Any client that can reach the API can read and change data.
- Single-user data model; there are no per-user records.
- No file attachments or email reminders.
- Stats are computed on each request, which is fine at small scale.
- The smoke test runs against a live server and needs MongoDB running.
- The seed script only inserts sample data when the collection is empty.
