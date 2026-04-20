const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middleware/errorHandler');
const notFoundHandler = require('./middleware/notFound');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ── Security & Parsing Middleware ──
app.use(helmet());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '10kb' })); // Limit body size for security
app.use(express.urlencoded({ extended: true }));

// ── Request Logger (Development) ──
if (process.env.NODE_ENV === 'development') {
    app.use((req, res, next) => {
        console.log(`📨 [${req.method}] ${req.originalUrl}`);
        next();
    });
}

// ── API Routes ──
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Task Manager API is running',
        environment: process.env.NODE_ENV,
        timestamp: new Date().toISOString(),
    });
});

app.use('/api/tasks', taskRoutes);

// ── Error Handling ──
// 1. Handle undefined routes (404)
app.use(notFoundHandler);

// 2. Global error handler (MUST be last middleware)
app.use(errorHandler);

// ── Start Server ──
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
});

// ── Unhandled Promise Rejections ──
process.on('unhandledRejection', (err) => {
    console.error('💥 UNHANDLED REJECTION:', err.message);
    // Graceful shutdown
    server.close(() => {
        process.exit(1);
    });
});

// ── Uncaught Exceptions ──
process.on('uncaughtException', (err) => {
    console.error('💥 UNCAUGHT EXCEPTION:', err.message);
    process.exit(1);
});

module.exports = app;
