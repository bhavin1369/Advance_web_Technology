# MongoDB Task Comments Backend

## Quick Start

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Configure environment**:
   - Edit `.env` with your MongoDB connection string
   - Set a secure JWT_SECRET

3. **Start server**:
   ```bash
   npm start          # Production mode
   npm run dev        # Development with auto-reload
   ```

## File Structure

```
backend/
├── models/
│   ├── Comment.js    - Comment schema with validations & indexes
│   ├── Task.js       - Task schema with relationships
│   └── User.js       - User schema
├── routes/
│   └── commentsRouter.js  - Full CRUD API endpoints
├── middleware/
│   └── authenticateToken.js  - JWT authentication
├── config/
│   └── database.js   - MongoDB connection helper
├── server.js         - Express app entry point
├── .env              - Environment variables
└── package.json      - Dependencies
```

## API Endpoints

All endpoints require `Authorization: Bearer <token>` header.

| Method | Endpoint                     | Description                  |
| ------ | ---------------------------- | ---------------------------- |
| GET    | `/api/comments/task/:taskId` | Get all comments for a task  |
| POST   | `/api/comments`              | Create new comment           |
| GET    | `/api/comments/:commentId`   | Get single comment           |
| PUT    | `/api/comments/:commentId`   | Update comment (author only) |
| DELETE | `/api/comments/:commentId`   | Delete comment (author only) |

See [BACKEND_SETUP.md](../BACKEND_SETUP.md) for detailed documentation.
