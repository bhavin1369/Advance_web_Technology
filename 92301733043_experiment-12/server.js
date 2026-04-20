require('dotenv').config();
const express = require('express');
const { connectDB, disconnectDB } = require('./db');
const {
  createUser,
  getUserById,
  getAllUsers,
  getUserByEmail,
  updateUser,
  deleteUser,
  deleteUsers,
  countUsers
} = require('./crud');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Error handling middleware
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// ==================== CREATE Routes ====================
/**
 * CREATE: POST /api/users - Create a new user
 */
app.post('/api/users', asyncHandler(async (req, res) => {
  const { name, email, phone, age } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  const user = await createUser({ name, email, phone, age });
  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: user
  });
}));

// ==================== READ Routes ====================
/**
 * READ: GET /api/users - Get all users
 */
app.get('/api/users', asyncHandler(async (req, res) => {
  const { limit = 100 } = req.query;
  const users = await getAllUsers({}, parseInt(limit));

  res.status(200).json({
    success: true,
    count: users.length,
    data: users
  });
}));

/**
 * READ: GET /api/users/:id - Get user by ID
 */
app.get('/api/users/:id', asyncHandler(async (req, res) => {
  const user = await getUserById(req.params.id);

  res.status(200).json({
    success: true,
    data: user
  });
}));

/**
 * READ: GET /api/users/email/:email - Get user by email
 */
app.get('/api/users/email/:email', asyncHandler(async (req, res) => {
  const user = await getUserByEmail(req.params.email);

  res.status(200).json({
    success: true,
    data: user
  });
}));

/**
 * READ: GET /api/users/count - Get total user count
 */
app.get('/api/stats/users/count', asyncHandler(async (req, res) => {
  const count = await countUsers();

  res.status(200).json({
    success: true,
    totalUsers: count
  });
}));

// ==================== UPDATE Routes ====================
/**
 * UPDATE: PUT /api/users/:id - Update user by ID
 */
app.put('/api/users/:id', asyncHandler(async (req, res) => {
  const { name, email, phone, age } = req.body;

  if (!name && !email && !phone && age === undefined) {
    return res.status(400).json({ error: 'At least one field must be provided for update' });
  }

  const updateData = {};
  if (name) updateData.name = name;
  if (email) updateData.email = email;
  if (phone) updateData.phone = phone;
  if (age !== undefined) updateData.age = age;

  const updatedUser = await updateUser(req.params.id, updateData);

  res.status(200).json({
    success: true,
    message: 'User updated successfully',
    data: updatedUser
  });
}));

// ==================== DELETE Routes ====================
/**
 * DELETE: DELETE /api/users/:id - Delete user by ID
 */
app.delete('/api/users/:id', asyncHandler(async (req, res) => {
  const result = await deleteUser(req.params.id);

  res.status(200).json({
    success: true,
    message: result.message,
    data: result
  });
}));

/**
 * DELETE: DELETE /api/users - Delete multiple users by filter
 */
app.delete('/api/users', asyncHandler(async (req, res) => {
  const { filter } = req.body;

  if (!filter) {
    return res.status(400).json({ error: 'Filter criteria required' });
  }

  const result = await deleteUsers(filter);

  res.status(200).json({
    success: true,
    message: result.message,
    data: result
  });
}));

// ==================== Health Check ====================
/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'Server is running' });
});

// ==================== Error Handling ====================
/**
 * 404 handler
 */
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

/**
 * Global error handler
 */
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error'
  });
});

// ==================== Server Startup ====================
async function startServer() {
  try {
    // Connect to MongoDB
    await connectDB();

    // Start Express server
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log('Routes:');
      console.log('  POST   /api/users           - Create user');
      console.log('  GET    /api/users           - Get all users');
      console.log('  GET    /api/users/:id       - Get user by ID');
      console.log('  GET    /api/users/email/:email - Get user by email');
      console.log('  GET    /api/stats/users/count  - Get user count');
      console.log('  PUT    /api/users/:id       - Update user');
      console.log('  DELETE /api/users/:id       - Delete user by ID');
      console.log('  DELETE /api/users           - Delete multiple users');
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('\nShutting down gracefully...');
  await disconnectDB();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\nShutting down gracefully...');
  await disconnectDB();
  process.exit(0);
});

// Start the server
startServer();

module.exports = app;
