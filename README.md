# MERN Todo App

A simple, intuitive todo application built using the MERN (MongoDB, Express.js, React.js, Node.js) stack. The app allows users to create, read, update, and delete tasks with a clean and responsive user interface.

## 🛠️ Tech Stack

### Frontend
- React.js - Frontend framework
- React Router - For routing and navigation
- Axios - For HTTP requests
- Tailwind CSS - For styling

### Backend
- Node.js - Runtime environment
- Express.js - Web application framework
- MongoDB - NoSQL database
- Mongoose - MongoDB object modeling
- JWT - For authentication

## ⚙️ Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

### Backend Setup
1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/mern-todo-app.git
   cd mern-todo-app/backend
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a .env file in the backend directory
   ```bash
   MONGODB_URI=your_mongodb_connection_string
   PORT=5000
   JWT_SECRET=your_jwt_secret
   ```

4. Start the server
   ```bash
   npm start
   ```

### Frontend Setup
1. Navigate to the frontend directory
   ```bash
   cd ../frontend
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a .env file in the frontend directory
   ```bash
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. Start the development server
   ```bash
   npm start
   ```

The application should now be running on `http://localhost:3000`

## :sparkles: Features
- User authentication (signup/login)
- Create, read, update, and delete todos
- Mark todos as complete/incomplete
- Filter todos by status
- Responsive design for mobile and desktop
