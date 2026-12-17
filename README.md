# Sweety – Blood Glucose Tracker

Sweety is a web application that allows users to record, manage and monitor their blood glucose readings. Users can register, log in, manage daily readings and view daily and monthly glucose reports.

## Features

### 1. Authentication
- User registration with name, email and password.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected routes.
- Each user can access only their own glucose readings.

### 2. Glucose Reading Management
- Add, view, edit and delete glucose readings.
- Four reading slots:
  - Morning (Fasting)
  - After Breakfast
  - After Lunch
  - After Dinner
- Store glucose values in mg/dL.
- Validate glucose values as whole numbers between 40 and 600.
- Prevent duplicate readings for the same slot and date.
- Maximum of four readings per day.
- Prevent future-dated readings.
- Filter reading history by date.

### 3. Reports

The application provides three types of reports:

**Daily Report**
- Displays readings for the selected date.
- Shows highest, lowest and average glucose values.
- Displays the total number of readings.
- Lists individual readings with their time slots.

**Month-to-date Report**
- Covers the first day of the selected month through the selected date.
- Displays highest, lowest, average and total readings.

**Previous Month Report**
- Covers the entire previous calendar month.
- Displays highest, lowest, average and total readings.

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- Ant Design
- Axios
- React Router
- Day.js

### Backend
- Node.js
- NestJS
- TypeScript
- Sequelize ORM
- JWT
- bcrypt
- class-validator

### Database and Tools
- PostgreSQL
- Docker
- Docker Compose
- pgAdmin

## Project Structure

```text
sweety/
│
├── backend/
│   ├── src/
│   │   ├── modules/
│   │   ├── core/
│   │   └── main.ts
│   ├── package.json
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── config/
│   │   └── App.tsx
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

## Prerequisites

Install the following before running the application:

- Node.js and npm
- Docker Desktop
- Git

## Getting Started

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd sweety
```

### 2. Configure environment variables

Configure the backend environment variables required by the application.

Refer to the backend configuration and provide the required values for:

- Database connection
- JWT secret
- Application configuration

Do not commit actual `.env` files or secrets to GitHub.

### 3. Start the backend and database

From the project root:

```bash
docker compose up --build
```

This starts the backend and PostgreSQL services configured in Docker Compose.

### 4. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend in your browser:

```text
http://localhost:5173
```

### 5. Access the database management interface

If pgAdmin is enabled in Docker Compose, open:

```text
http://localhost:5050
```

Connect to the PostgreSQL service using the database configuration in your Docker Compose file.

## API Endpoints

All glucose reading endpoints require JWT authentication.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users/register` | Register a new user |
| POST | `/users/login` | Log in |

### Glucose Readings

| Method | Endpoint | Description |
|---|---|---|
| POST | `/glucose` | Add a glucose reading |
| GET | `/glucose` | Get all readings for the logged-in user |
| GET | `/glucose/daily?date=YYYY-MM-DD` | Get readings for a selected date |
| PUT | `/glucose/:readingId` | Update a reading |
| DELETE | `/glucose/:readingId` | Delete a reading |

### Reports

| Method | Endpoint | Description |
|---|---|---|
| GET | `/glucose/reports?date=YYYY-MM-DD` | Get daily, month-to-date and previous-month reports |

## Validation Rules

- Glucose value is required.
- Glucose value must be a whole number between 40 and 600 mg/dL.
- Only one reading is allowed per time slot per day.
- A maximum of four readings is allowed per day.
- Future dates are not allowed.
- Users can access only their own readings.

## Assumptions and Implementation Notes

- The assignment describes a Node.js and Express API. This implementation uses NestJS with TypeScript to structure the backend into modules, controllers and services.
- PostgreSQL is used as the relational database, with Sequelize as the ORM.
- JWT authentication is used to protect private APIs.
- Report calculations are based on the date selected by the user.
- The Monthly report represents the entire previous calendar month.
- The Month-to-date report covers the first day of the selected month through the selected date.

## Author

Developed as a blood glucose tracking application assignment.

