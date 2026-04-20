# Setup Instructions

## Prerequisites
- Node.js (v14+)
- MongoDB (running locally on port 27017)
- npm or yarn

## Backend Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start MongoDB:**
   ```bash
   # Make sure MongoDB is running
   mongod
   ```

3. **Start the backend server:**
   ```bash
   npm start
   # Or for development with auto-reload:
   npm run dev
   ```

   Server will run on: `http://localhost:5000`

## Frontend Setup

1. **Navigate to client folder:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the React app:**
   ```bash
   npm start
   ```

   App will open at: `http://localhost:3000`

## Testing the Application

1. **Register a new user:**
   - Go to http://localhost:3000/register
   - Create an account

2. **Login:**
   - Enter your credentials

3. **Create a task:**
   - Click "+ New Task" button
   - Fill in the task details
   - Click "Create Task"

4. **Open a task and add comments:**
   - Click on a task from the list
   - Scroll down to "Add a Comment" section
   - Type your comment (1-1000 characters)
   - Click "Post Comment"

5. **Test real-time updates:**
   - Open the same task in two browser windows
   - Add a comment in one window
   - See it appear instantly in the other window (no refresh needed!)

6. **Edit/Delete comments:**
   - Hover over your comment
   - Click "Edit" to modify
   - Click "Delete" to remove (with confirmation)

## Troubleshooting

**MongoDB connection error:**
- Make sure MongoDB is running: `mongod`
- Check if running on localhost:27017

**CORS error:**
- Backend and frontend should run on different ports (5000 and 3000)
- CORS is configured in server.js

**Socket.io connection failed:**
- Make sure backend is running on port 5000
- Check browser console for errors

**Comments not updating in real-time:**
- Check if Socket.io connection is established (browser DevTools)
- Verify JWT token is valid
- Check browser console for socket errors

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Tasks
- `GET /api/tasks` - Get all user's tasks
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Comments
- `GET /api/comments/task/:taskId` - Get all comments for a task
- `POST /api/comments` - Create new comment
- `PUT /api/comments/:id` - Update comment
- `DELETE /api/comments/:id` - Delete comment

All endpoints except `/api/auth/*` require JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```
