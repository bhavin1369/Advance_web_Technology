import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';

import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import commentsRouter from './routes/commentsRouter.js';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/task-management', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('MongoDB connected');
}).catch(err => {
  console.log('MongoDB connection error:', err);
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/comments', commentsRouter);

// Socket.io middleware for authentication
io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  
  if (!token) {
    return next(new Error('Authentication required'));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    socket.userId = decoded.id;
    next();
  } catch (error) {
    next(new Error('Invalid token'));
  }
});

// Socket.io connection
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id} (userId: ${socket.userId})`);

  // Join a room for task-specific updates
  socket.on('join-task', (taskId) => {
    socket.join(`task-${taskId}`);
    console.log(`User ${socket.userId} joined task room: task-${taskId}`);
  });

  // Listen for comment:created event
  socket.on('comment:created', (data) => {
    io.to(`task-${data.taskId}`).emit('comment:created', data);
    console.log(`Comment created event emitted for task: ${data.taskId}`);
  });

  // Listen for comment:updated event
  socket.on('comment:updated', (data) => {
    io.to(`task-${data.taskId}`).emit('comment:updated', data);
    console.log(`Comment updated event emitted for task: ${data.taskId}`);
  });

  // Listen for comment:deleted event
  socket.on('comment:deleted', (data) => {
    io.to(`task-${data.taskId}`).emit('comment:deleted', data);
    console.log(`Comment deleted event emitted for task: ${data.taskId}`);
  });

  // Listen for task:updated event
  socket.on('task:updated', (data) => {
    io.emit('task:updated', data);
    console.log(`Task updated event emitted: ${data.taskId}`);
  });

  // Listen for task:created event
  socket.on('task:created', (data) => {
    io.emit('task:created', data);
    console.log(`Task created event emitted`);
  });

  // Disconnect
  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

// Make io accessible to routes
app.use((req, res, next) => {
  req.io = io;
  next();
});

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
