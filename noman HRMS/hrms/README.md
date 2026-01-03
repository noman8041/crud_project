# Human Resource Management System (HRMS)

A full-stack HRMS application built with React (frontend) and Node.js + Express (backend). This project includes user authentication, employee management, attendance tracking, and leave management.

## Features

- **User Authentication**: JWT-based login with role-based access control (Admin, HR, Employee)
- **Employee Management**: CRUD operations for employees
- **Department Management**: Create and manage departments
- **Attendance Tracking**: Check-in/check-out functionality
- **Leave Management**: Apply for leave and approve/reject requests

## Project Structure

```
hrms/
├── frontend/     # React application
└── backend/      # Node.js + Express server
    ├── models/       # Mongoose models
    ├── routes/       # API routes
    ├── controllers/  # Route controllers
    ├── middleware/   # Authentication and authorization
    ├── config/       # Database configuration
    └── server.js     # Main server file
```

## Prerequisites

Before running this project, make sure you have the following installed:

1. **Node.js** (version 14 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **MongoDB**
   - **Option 1: Local Installation**
     - Download from: https://www.mongodb.com/try/download/community
     - Install and start MongoDB service
   - **Option 2: MongoDB Atlas (Cloud)**
     - Create account at: https://www.mongodb.com/atlas
     - Create a cluster and get connection string

## Setup Instructions

### Step 1: Clone or Download the Project

Navigate to your desired directory and create the project structure as shown.

### Step 2: Setup Backend

1. Open a terminal/command prompt
2. Navigate to the backend folder:
   ```
   cd hrms/backend
   ```

3. Install backend dependencies:
   ```
   npm install
   ```

4. Create environment file:
   - Copy `.env.example` to `.env`
   - Edit `.env` file and update the values:
     ```
     MONGO_URI=mongodb://localhost:27017/hrms  # or your Atlas connection string
     JWT_SECRET=your_super_secret_jwt_key_here  # use a strong random string
     PORT=5000
     ```

5. Start the backend server:
   ```
   npm run dev
   ```
   - Server will run on: http://localhost:5000

### Step 3: Setup Frontend

1. Open a new terminal/command prompt
2. Navigate to the frontend folder:
   ```
   cd hrms/frontend
   ```

3. Install frontend dependencies:
   ```
   npm install
   ```

4. Start the React development server:
   ```
   npm start
   ```
   - Frontend will run on: http://localhost:3000

### Step 4: Access the Application

1. Open your web browser
2. Go to: http://localhost:3000
3. You should see the login page

### Step 5: Create Initial Admin User

Since there's no initial user, you'll need to create one manually or modify the code to allow registration.

For development, you can temporarily allow registration or create a user directly in MongoDB.

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login

### Users (Protected)
- `GET /api/users` - Get all users (Admin/HR only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user (Admin/HR only)
- `DELETE /api/users/:id` - Delete user (Admin only)

### Attendance (Protected)
- `GET /api/attendance` - Get attendance records
- `POST /api/attendance/checkin` - Check in
- `POST /api/attendance/checkout` - Check out

### Leaves (Protected)
- `GET /api/leaves` - Get leave requests
- `POST /api/leaves` - Apply for leave
- `PUT /api/leaves/:id` - Update leave status (Admin/HR only)

### Departments (Protected)
- `GET /api/departments` - Get all departments
- `POST /api/departments` - Create department (Admin/HR only)
- `PUT /api/departments/:id` - Update department (Admin/HR only)
- `DELETE /api/departments/:id` - Delete department (Admin only)

## User Roles

1. **Admin**: Full access to all features
2. **HR**: Manage employees, attendance, leaves; view all data
3. **Employee**: View personal profile, attendance; apply for leave

## Technologies Used

- **Frontend**: React, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

## Development Notes

- The frontend is configured to proxy API requests to the backend (localhost:5000)
- JWT tokens are stored in localStorage
- Passwords are hashed using bcrypt
- CORS is enabled for cross-origin requests

## Troubleshooting

1. **MongoDB Connection Issues**:
   - Ensure MongoDB is running (if local)
   - Check your connection string in `.env`

2. **Port Already in Use**:
   - Change PORT in `.env` for backend
   - React dev server usually runs on 3000, but can be changed

3. **CORS Errors**:
   - Make sure backend is running on the correct port
   - Check CORS configuration in server.js

4. **Authentication Issues**:
   - Ensure JWT_SECRET is set correctly
   - Check token expiration (30 days)

## Future Enhancements

- Email notifications for leave approvals
- File upload for employee documents
- Advanced reporting and analytics
- Mobile-responsive design improvements
- Password reset functionality

This project is suitable for learning full-stack development and can be extended with additional features as needed.