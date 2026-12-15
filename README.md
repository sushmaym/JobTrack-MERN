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

```bash
cd backend
npm run test:api
```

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
