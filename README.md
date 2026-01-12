# NexusDash - Scalable Web App with Auth & Dashboard

A modern, secure, and scalable Task Management application built as part of the Frontend Developer Intern Task. This project demonstrates full-stack integration, secure authentication, and a responsive UI.

## 🚀 Features

- *JWT Authentication:* Secure login and signup flow using JSON Web Tokens.
- *Password Hashing:* User passwords are encrypted using bcryptjs before being stored in MongoDB.
- *Task Dashboard (CRUD):* Users can Create, Read, and Delete tasks in real-time.
- *Search & Filter:* Instant search functionality to filter tasks by title.
- *Protected Routes:* Dashboard is only accessible to authenticated users with a valid token.

## 🛠️ Tech Stack

- *Frontend:* Next.js (React), Axios, CSS-in-JS
- *Backend:* Node.js, Express.js
- *Database:* MongoDB
- *Security:* JWT, Bcryptjs

## 📦 Installation & Setup

### 1. Backend Setup
1. Navigate to the backend folder.
2. Install dependencies: npm install
3. Start the server: node index.js (Running on port 5000)

### 2. Frontend Setup
1. Navigate to the frontend folder.
2. Install dependencies: npm install
3. Start the app: npm run dev (Running on port 3000)

## 📝 Scalability Note (For Production)

To scale this integration for production, I would:
1. *State Management:* Implement Redux Toolkit or React Query for better data caching and state handling.
2. *Security:* Use 'httpOnly' cookies for storing JWT tokens to prevent XSS attacks.
3. *Architecture:* Move to a Controller-Service-Repository pattern in the backend for better maintainability.
4. *Validation:* Use libraries like Zod or Joi for robust schema validation on both frontend and backend.