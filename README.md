# Recruitment Management System

## Project Overview

The Recruitment Management System is a full-stack web application designed to simplify and manage the recruitment process. It helps HR teams manage job postings, receive candidate applications, filter applicants, track candidate statuses, and monitor recruitment activities through a dashboard.

## Features

- **HR Dashboard:** Displays total jobs, total applicants, shortlisted candidates, and rejected candidates.
- **Job Management:** Create and view job postings.
- **Candidate Applications:** Allows candidates to apply for available job positions.
- **Candidate Management:** View and manage candidate applications.
- **Candidate Status Management:** Shortlist or reject candidates.
- **Applicant Filtering:** Filter candidates based on skills and work experience.
- **Recruitment Analytics:** View recruitment statistics through the dashboard.

## Technologies Used

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Web
- Spring Data JPA
- Hibernate
- Maven

### Frontend
- React.js 19
- JavaScript
- React Router
- Axios
- CSS

### Database
- MySQL

## Project Structure

```text
RecruitmentSystem/
│
├── RecruitmentSystem/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/recruitment/
│   │       │   ├── config/
│   │       │   ├── controller/
│   │       │   ├── model/
│   │       │   ├── repository/
│   │       │   └── service/
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
│
└── recruitment-ui/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   └── services/
    └── package.json
```

## Installation and Setup

### Prerequisites

- Java JDK 17
- Maven
- MySQL
- Node.js and npm

### 1. Configure the Database

Create a MySQL database:

```sql
CREATE DATABASE recruitment_db;
```

Configure your database credentials in:

`RecruitmentSystem/src/main/resources/application.properties`

Default database configuration:

- Database: recruitment_db
- Host: localhost
- Port: 3307
- Username: root

Update the configuration according to your MySQL setup.

### 2. Run the Backend

Open a terminal in the backend directory:

```bash
cd RecruitmentSystem
mvn spring-boot:run
```

Backend URL:

`http://localhost:8081`

### 3. Run the Frontend

Open another terminal in the frontend directory:

```bash
cd recruitment-ui
npm install
npm start
```

Frontend URL:

`http://localhost:3000`

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Retrieve all job postings |
| POST | `/api/jobs` | Create a new job posting |
| GET | `/api/candidates` | Retrieve all candidates |
| POST | `/api/candidates` | Submit a candidate application |
| PUT | `/api/candidates/{id}/status` | Update candidate status |
| GET | `/api/candidates/filter/skill?skill={skill}` | Filter candidates by skill |
| GET | `/api/candidates/filter/experience?exp={years}` | Filter candidates by experience |
| GET | `/api/analytics` | Retrieve recruitment statistics |

## Application Modules

1. HR Dashboard
2. Job Management
3. Candidate Application
4. Candidate Management
5. Applicant Filtering
6. Recruitment Analytics

## Future Enhancements

- User authentication and role-based access.
- Resume upload and automated resume screening.
- Email notifications for application status updates.
- Advanced recruitment analytics.
- Interview scheduling and management.

## GitHub Repository

[Recruitment Management System](https://github.com/Pssuryateja17/RecruitmentSystem)

---

**Project Name:** Recruitment Management System

**Backend:** Java & Spring Boot

**Frontend:** React.js

**Database:** MySQL
