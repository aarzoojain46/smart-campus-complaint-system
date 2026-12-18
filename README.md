# Smart Campus Complaint Management System

A full-stack MERN application that simplifies campus complaint management by allowing students to report issues, track complaint progress, and communicate with staff. Administrators can manage users, assign complaints to staff members, and monitor their resolution, while staff can handle assigned complaints and update their status.

**GitHub Repository:** https://github.com/aarzoojain46/smart-campus-complaint-system

---

## 1. Features and Functionality

The application provides role-based functionality for three types of users: Students, Admins, and Staff.

### Student
- Register and log in securely.
- Submit complaints with a title, description, category, and priority.
- View and track submitted complaints.
- Check complaint status and assigned staff details.
- Add comments to complaints and view updates.

### Admin
- Access an overview dashboard with complaint statistics.
- View and manage all campus complaints.
- Assign complaints to staff members.
- Update complaint statuses.
- Add resolution notes.
- Manage student and staff accounts.
- Filter and search complaint records.

### Staff
- View assigned complaints through a dedicated dashboard.
- Access complaint details.
- Update complaint status.
- Add comments and communicate about complaints.
- Track the progress of assigned issues.

### Additional Features
- Role-based access control.
- JWT-based authentication.
- Password hashing.
- Form validation and error handling.
- MongoDB database integration.
- Responsive React-based user interface.

---

## 2. Technologies Used

| Area | Technology |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Password Security | bcrypt |
| API Communication | Axios |
| Development Tools | VS Code, Code0, Git, GitHub |

---

## 3. Application Architecture

The project follows a client-server architecture using the MERN stack.

### Architecture Overview

```text
                 STUDENT / ADMIN / STAFF
                           |
                           v
                  REACT FRONTEND
                    (Vite + React)
                           |
                           v
                  API SERVICE LAYER
                       (Axios)
                           |
                           v
                    EXPRESS SERVER
                           |
                           v
                  ROUTES AND MIDDLEWARE
                           |
                           v
                     CONTROLLERS
                           |
                           v
                       MODELS
                      (Mongoose)
                           |
                           v
                     MONGODB ATLAS
```

### Architecture Explanation

- **Frontend:** React handles the user interface, dashboards, forms, and role-specific pages.
- **API Service Layer:** Axios communicates with the backend through REST API endpoints.
- **Backend:** Express.js handles incoming requests and application logic.
- **Middleware:** Handles authentication, role-based authorization, and error handling.
- **Models:** Mongoose models define and interact with the application's data.
- **Database:** MongoDB Atlas stores user accounts, complaints, comments, and related information.

---

## 4. Project Structure

```text
smart-campus-complaint/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   ├── app.js
│   └── seed.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   ├── index.html
│   └── vite.config.js
│
├── setup.sh
├── setup.bat
├── package.json
├── .gitignore
└── README.md
```

---

## 5. Setup and Installation

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/aarzoojain46/smart-campus-complaint-system.git
```

Navigate into the project directory:

```bash
cd smart-campus-complaint
```

### Step 2: Install Dependencies

Run the setup script:

**macOS / Linux:**

```bash
chmod +x setup.sh
./setup.sh
```

**Windows:**

```bash
setup.bat
```

Alternatively, install the dependencies using npm as specified in the project configuration.

### Step 3: Configure Environment Variables

Create or configure the backend `.env` file using the provided `.env.example` as a reference.

Configure the required values:

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173
```

Replace the placeholder values with your own configuration. Do not upload your actual `.env` file, database credentials, or JWT secret to GitHub.

### Step 4: Seed the Database

Run the following command from the project root:

```bash
npm run seed
```

This populates the database with sample users and complaints for testing.

---

## 6. Running the Application

Start the development environment:

```bash
npm run dev
```

The frontend and backend will start using the project's development scripts.

Open the frontend in your browser:

**http://localhost:5173**

The backend runs on the port configured in `backend/.env`. The Vite development server proxies API requests to the backend.

If you change the backend port, make sure the frontend proxy configuration uses the same port.

---

## 7. Screenshots and Demonstration

The following screenshots showcase the main features and user interfaces of the Smart Campus Complaint Management System.

All screenshots are available in the docs/screenshots/ directory.

![Landing Page](docs/screenshots/01-landing.png)

![Student Dashboard](docs/screenshots/02-student-dashboard.png)

![Admin Dashboard](docs/screenshots/03-admin-dashboard.png)

![All Complaints](docs/screenshots/04-all-complaints.png)

![Staff Dashboard](docs/screenshots/05-staff-dashboard.png)

![Complaint Details](docs/screenshots/06-complaint-details.png)


These screenshots demonstrate the application's role-based dashboards, complaint management workflow, and complaint tracking functionality.

---

## 8. AI Development Experience – Using Code0

During the development and review of this project, I used **Code0**, a VS Code extension, as an AI-assisted development tool.

I used Code0 to understand the existing codebase, review implementation quality, identify possible issues, and improve the project's documentation.

Rather than accepting AI-generated suggestions directly, I independently checked the relevant source files, compared the suggestions with the actual implementation, and manually tested important application workflows.

This experience helped me understand how AI tools can support software development while highlighting the importance of reviewing and validating their outputs.

---

## 9. Specific Tasks Performed Using Code0

I used Code0 for the following four activities:

### Activity 1: Repository Architecture Analysis

**Objective:** Understand the overall structure and architecture of the application.

**Tasks performed:**
- Analysed the frontend and backend folder structure.
- Identified the responsibilities of routes, controllers, models, and middleware.
- Reviewed authentication and role-based access flow.
- Understood how the frontend communicates with the backend.
- Examined the complaint management workflow.

**Outcome:** Gained a clearer understanding of the application's architecture, code organization, and interaction between different modules.

### Activity 2: Backend Code Review

**Objective:** Review the backend implementation for potential bugs, security concerns, and code quality improvements.

**Tasks performed:**
- Reviewed authentication and JWT implementation.
- Examined role-based authorization.
- Checked complaint creation, assignment, status updates, and comments.
- Reviewed input validation and error handling.
- Examined database operations and security practices.

**Outcome:** The review did not identify critical backend issues. It suggested improvements such as login rate limiting, stronger password validation, security headers, and authorization failure logging.

### Activity 3: Frontend Code Review

**Objective:** Evaluate the React frontend and its integration with the backend.

**Tasks performed:**
- Reviewed React components and page organization.
- Examined authentication context and protected routes.
- Checked role-based navigation for Students, Admins, and Staff.
- Reviewed Axios API integration.
- Investigated potential duplicate components and configuration issues.

**Independent verification:** Compared the student and admin complaint pages, checked route configuration, and verified the frontend-backend port configuration.

**Outcome:** Confirmed that the student and admin complaint pages serve different purposes and that the role-based routes were correctly configured. Identified a port configuration difference between default settings that should be clarified for fresh installations.

### Activity 4: Project Documentation Review

**Objective:** Review the README and improve the documentation for developers and users.

**Tasks performed:**
- Reviewed installation and setup instructions.
- Checked environment variable documentation.
- Examined the project architecture and folder structure documentation.
- Reviewed API endpoint and testing instructions.
- Identified opportunities to improve setup guidance and developer onboarding.

**Outcome:** Identified documentation improvements related to environment configuration, database setup, Postman usage, architecture diagrams, and known testing limitations.

### Key Learning from Code0

Using Code0 helped me understand how AI-assisted tools can make code exploration and review more efficient. I also learned that AI-generated findings are not always accurate. Some suggestions required checking the actual source code before deciding whether they represented genuine issues.

The most important takeaway was to use AI as a development assistant, not as a replacement for independent reasoning, testing, and verification.

---

## 10. Testing

The application was manually tested using different user roles.

The testing covered:

- Student registration and login.
- Input validation for authentication forms.
- Complaint submission and validation.
- Viewing and tracking complaints.
- Comment submission and persistence.
- Admin complaint assignment and status updates.
- Resolution notes.
- Student and staff management.
- Staff login and assigned complaint workflows.
- Role-based access restrictions.

The application was tested with sample data populated through the database seeding script.

---

## 11. Future Improvements

Some possible enhancements for future versions include:

- Email and in-app notifications for complaint updates.
- File and image attachments for complaints.
- Complaint priority escalation.
- Advanced analytics and reporting.
- Automated testing and end-to-end testing.
- Improved mobile experience.

---

## 12. Conclusion

The Smart Campus Complaint Management System demonstrates how the MERN stack can be used to build a practical full-stack application with authentication, role-based access, database management, and real-world workflows.

Building this project provided hands-on experience with frontend and backend integration, REST APIs, MongoDB, authentication, debugging, testing, GitHub collaboration, and AI-assisted development using Code0.

---

**Developed as a full-stack MERN project.**