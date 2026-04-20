# User Management System - MERN Stack

A full-stack web application built with **MongoDB**, **Express.js**, **React.js**, and **Node.js** for managing user data with CRUD operations.

## Project Structure

```
project/
├── backend/                    # Node.js Express Server
│   ├── models/
│   │   └── User.js            # MongoDB User Schema
│   ├── controllers/
│   │   └── userController.js  # CRUD Logic
│   ├── routes/
│   │   └── userRoutes.js      # API Routes
│   ├── server.js              # Express Server
│   ├── package.json           # Backend Dependencies
│   └── .env                   # Environment Variables
│
└── frontend/                   # React Application
    ├── src/
    │   ├── components/
    │   │   ├── UserForm.js    # Form Component
    │   │   └── UserList.js    # List Component
    │   ├── services/
    │   │   └── userService.js # API Calls
    │   ├── styles/            # CSS Files
    │   ├── App.js             # Main App Component
    │   ├── index.js           # React Entry Point
    │   └── index.css          # Global Styles
    ├── public/
    │   └── index.html         # HTML Template
    └── package.json           # Frontend Dependencies
```

## Features

✅ **Create Users** - Add new user records with validation
✅ **Read Users** - Fetch all users from the database
✅ **Update Users** - Edit existing user information
✅ **Delete Users** - Remove users from the database
✅ **Responsive Design** - Works on desktop and mobile
✅ **Error Handling** - User-friendly error messages
✅ **Form Validation** - Required field validation

## Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB** (running locally on port 27017)
- **npm** or **yarn**

## Installation

### 1. Clone the repository
```bash
cd 92301733043_experiment-13
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create or verify your .env file with:
# MONGODB_URI=mongodb://localhost:27017/crud_db
# PORT=5000
# NODE_ENV=development

# Start the server
npm start
# or for development with auto-reload
npm run dev
```

Backend will run on: `http://localhost:5000`

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

Frontend will run on: `http://localhost:3000`

## API Endpoints

All endpoints return JSON responses:

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create new user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

### Health Check
- GET `/api/health` - Server status

## User Schema

```javascript
{
  name: String (required),
  email: String (required, unique),
  phone: String (optional),
  age: Number (optional),
  city: String (optional),
  createdAt: Date,
  updatedAt: Date
}
```

## Example API Requests

### Create User
```bash
POST http://localhost:5000/api/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "age": 28,
  "city": "New York"
}
```

### Update User
```bash
PUT http://localhost:5000/api/users/:id
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "age": 26
}
```

### Get All Users
```bash
GET http://localhost:5000/api/users
```

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment configuration

### Frontend
- **React.js** - UI library
- **Axios** - HTTP client
- **CSS3** - Styling
- **React Hooks** - State management

## Running Both Servers

You need **two terminal windows**:

**Terminal 1 (Backend):**
```bash
cd backend
npm start
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm start
```

Then open: `http://localhost:3000`

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify `crud_db` database exists

### CORS Errors
- Backend CORS is already configured to accept requests from `http://localhost:3000`
- If frontend is on different port, update `cors()` in `backend/server.js`

### Port Already in Use
```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Dependencies Issues
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Development Tips

1. **Backend**: Use `npm run dev` for development with auto-reload
2. **Frontend**: React automatically reloads on code changes
3. **MongoDB**: Use MongoDB Compass to view database
4. **Testing API**: Use Postman or curl commands

## Future Enhancements

- User authentication (login/signup)
- Password hashing
- JWT tokens
- User roles and permissions
- Search and filter functionality
- Pagination
- User profile pictures
- API documentation with Swagger

## License

MIT License

## Author

Created with ❤️ for CRUD operations learning

---

**Happy Coding! 🚀**
