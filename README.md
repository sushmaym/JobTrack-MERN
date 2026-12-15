# JobTrack – MERN Stack Job Application Tracker

## 1. Project Overview

JobTrack is a full-stack web application developed using the MERN stack. It helps students and job seekers manage their job applications in one place.

Users can add applications, update their status, search and filter records, and monitor their job search progress through a dashboard.

## 2. Features

- Dashboard with job application statistics.
- Add, view, edit and delete job applications.
- Update application status.
- Search applications by company name or job role.
- Filter applications by status and job type.
- Form validation and error handling.
- Responsive user interface.
- MongoDB database integration.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | Backend framework |
| React.js | Frontend |
| Node.js | Backend runtime |
| JavaScript | Programming |
| CSS3 | Styling |
| Vite | Frontend development |
| REST API | Communication |
| Git and GitHub | Version control |

## 4. Application Architecture

React Frontend  
↓  
REST API Requests  
↓  
Node.js and Express.js Backend  
↓  
MongoDB Database  
↓  
API Response to Frontend

## 5. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Community Server
- Visual Studio Code
- Git

### Clone the repository

```bash
git clone https://github.com/sushmaym/JobTrack-MERN.git
cd JobTrack-MERN
```

### Backend setup

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

### Frontend setup

Open another terminal:

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:5173` in your browser.

Make sure MongoDB is running.

## 6. Testing

The backend API test script was executed successfully.

Command:

```bash
cd backend
npm run test:api
```

### API Test Results

14 out of 14 tests passed.

| Test Case | Result |
|---|---|
| Create application | PASS |
| Get application by ID | PASS |
| Update application status | PASS |
| Search by company name | PASS |
| Filter by status | PASS |
| Exclude non-matching status | PASS |
| Dashboard statistics | PASS |
| Required field validation | PASS |
| Invalid status validation | PASS |
| Invalid job URL validation | PASS |
| Invalid ID validation | PASS |
| Missing record validation | PASS |
| Delete application | PASS |
| Verify deleted record returns 404 | PASS |

Overall Result: 14/14 PASS

## 7. Screenshots

Screenshots are available in the `screenshots/` directory.

- Dashboard
- Applications
- Add Application
- Application Details
- Edit Application
- API Test Results

## 8. AI Development Experience – Code0

Code0 was used as an AI-assisted development tool during the project development process.

The development experience should describe the actual tasks performed using Code0, including project setup, frontend development, backend implementation, database integration, or debugging where applicable.

## 9. Future Enhancements

- User authentication.
- Application reminders.
- Interview scheduling.
- Analytics and reports.
- Resume management.

## 10. Author

Sushma Y M

MCA Student | Aspiring Software Developer

GitHub: https://github.com/sushmaym

LinkedIn: https://www.linkedin.com/in/sushma-ym-124333338