<<<<<<< HEAD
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
=======
# JobTrack – MERN Stack Job Application Tracker

## 1. Project Overview

JobTrack is a full-stack web application developed using the MERN stack to help job seekers efficiently manage and track their job applications in one place.

The application allows users to add job applications, update application statuses, search applications by company name, filter applications, and monitor their job search progress through a dashboard.

The main objective is to simplify the job application tracking process through an organized and user-friendly interface.

## 2. Features and Functionality

- Dashboard to view job application statistics.
- Add new job applications with relevant details.
- View and manage all saved job applications.
- Access individual application details.
- Edit existing application information and status.
- Delete unwanted application records.
- Search applications by company name.
- Filter applications based on application status.
- Validate required fields, job URLs, application status, and IDs.
- Store and retrieve application records using MongoDB.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | NoSQL database |
| Express.js | Backend framework |
| React.js | Frontend development |
| Node.js | Backend runtime |
| JavaScript | Application development |
| HTML5 | Web structure |
| CSS3 | Styling |
| Vite | Frontend development server |
| REST API | Frontend-backend communication |
| Git & GitHub | Version control |

## 4. Application Architecture

JobTrack follows a client-server architecture using the MERN stack.

### Architecture Flow

Browser (React Frontend)  
↓  
REST API Requests  
↓  
Node.js + Express.js Backend  
↓  
MongoDB Database  
↓  
API Response to React Frontend

### Project Structure

```text
JobTrack-MERN/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── other backend files
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── other frontend files
│
├── README.md
└── .gitignore
```

## 5. Installation and Setup Instructions

### Prerequisites

- Node.js and npm
- MongoDB Community Server
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd JobTrack-MERN
```

### Step 2: Set Up the Backend

```bash
cd backend
npm install
```

Create the environment file on Windows:

```cmd
copy .env.example .env
```

Configure the MongoDB connection in the .env file:

```env
MONGO_URI=mongodb://127.0.0.1:27017/jobtrack
```

### Step 3: Start the Backend

```bash
npm run dev
```

The backend server runs on:

```text
http://localhost:5000
```

### Step 4: Set Up the Frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Create the environment file:

```cmd
copy .env.example .env
```

### Step 5: Start the Frontend

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

Note: Keep MongoDB, backend, and frontend running while using the application.

## 6. Running the Application

1. Ensure MongoDB is running.
2. Start the backend using npm run dev inside the backend folder.
3. Start the frontend using npm run dev inside the frontend folder.
4. Open http://localhost:5173 in your browser.
5. Explore the dashboard and manage job applications.

### Sample Data (Optional)

To insert sample job applications:

```bash
cd backend
npm run seed
```

The seed script adds six sample applications when the database does not already contain records.

## 7. Testing

The backend API was tested using the project's API test script.

Run the following command:

>>>>>>> 4d7a9810686b71c0e30dccc41aa74453fe544130
```bash
cd backend
npm run test:api
```
<<<<<<< HEAD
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
=======

### API Test Results

14 out of 14 tests passed successfully.

| Test Case | Result |
|---|---|
| Create application | PASS |
| GET application by ID | PASS |
| Update application status | PASS |
| Search by company name | PASS |
| Filter by status | PASS |
| Exclude non-matching status | PASS |
| Dashboard statistics | PASS |
| Missing required field validation | PASS |
| Invalid status validation | PASS |
| Invalid job URL validation | PASS |
| Invalid ID validation | PASS |
| Missing record validation | PASS |
| Delete application | PASS |
| Verify deleted record returns 404 | PASS |

Overall Result: 14/14 PASS

## 8. Screenshots and Demonstration

Screenshots of the application can be found in the screenshots/ directory.

Add the following screenshots:

- Dashboard
- All Applications
- Add Application
- Application Details
- Edit Application

Demo Video: Add your demonstration video link here.

## 9. AI Development Experience – Code0

During the development of JobTrack, AI-assisted development tools were used to support the development process, understand implementation approaches, troubleshoot issues, and improve development efficiency.

### Specific AI-Assisted Development Tasks

1. Project Setup: Describe how Code0 helped with MERN project structure or initial setup.
2. Backend Development: Describe assistance with Express routes, REST APIs, or backend logic.
3. Frontend Development: Describe assistance with React components or UI implementation.
4. MongoDB Integration: Describe assistance with database connection or CRUD operations.
5. Debugging and Testing: Describe specific errors or API testing tasks where Code0 helped.

AI assistance was used as a development aid, while the implementation and testing were reviewed to understand the application's functionality.

## 10. Future Enhancements

- User authentication and individual user accounts.
- Application reminders and notifications.
- Interview scheduling and tracking.
- Analytics and visual reports.
- Resume management and job recommendations.

## 11. Author

Sushma Y M

MCA Student | Aspiring Software Developer

GitHub: https://github.com/sushmaym

LinkedIn: https://www.linkedin.com/in/sushma-ym-124333338

---

If you find this project useful, consider giving the repository a star!
>>>>>>> 4d7a9810686b71c0e30dccc41aa74453fe544130
