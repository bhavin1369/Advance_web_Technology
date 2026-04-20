const express = require('express');
const router = express.Router();

const { getUsers, getUserById, updateUser, deleteUser } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

// All user routes require authentication
router.use(protect);

// Admin-only routes
router.get('/', authorize('admin'), getUsers);
router.delete('/:id', authorize('admin'), deleteUser);

// Auth user or admin
router.get('/:id', getUserById);
router.put('/:id', updateUser);

module.exports = router;
