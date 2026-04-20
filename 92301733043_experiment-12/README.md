# MongoDB CRUD Operations with Node.js

A complete CRUD (Create, Read, Update, Delete) application built with Node.js, Express, and MongoDB.

## Project Structure

```
.
├── db.js              # MongoDB connection setup
├── crud.js            # CRUD operations
├── server.js          # Express server and API routes
├── package.json       # Dependencies
└── .env               # Environment variables
```

## Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Ensure MongoDB is running:**
   - Local: `mongod` (starts on port 27017)
   - Or use MongoDB Atlas (cloud)

3. **Configure environment variables** (`.env`):
```
MONGO_URI=mongodb://localhost:27017
DB_NAME=crud_db
PORT=3000
```

## Running the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### CREATE - Add new user
**POST** `/api/users`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "age": 30
}
```
Response:
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "age": 30,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

### READ - Get all users
**GET** `/api/users?limit=20`
```
Response: Array of all users
```

### READ - Get user by ID
**GET** `/api/users/{userId}`
```
Response: Single user document
```

### READ - Get user by email
**GET** `/api/users/email/{email}`
```
Response: Single user document matching email
```

### READ - Get user count
**GET** `/api/stats/users/count`
```json
{
  "success": true,
  "totalUsers": 42
}
```

### UPDATE - Update user
**PUT** `/api/users/{userId}`
```json
{
  "name": "Jane Doe",
  "age": 31
}
```
Response: Updated user document

### DELETE - Delete user by ID
**DELETE** `/api/users/{userId}`
```json
{
  "success": true,
  "message": "User 507f1f77bcf86cd799439011 deleted successfully",
  "deletedCount": 1
}
```

### DELETE - Delete multiple users
**DELETE** `/api/users`
```json
{
  "filter": { "age": { "$lt": 18 } }
}
```

## CRUD Functions Reference

### db.js
- `connectDB()` - Connect to MongoDB
- `disconnectDB()` - Close MongoDB connection
- `getDB()` - Get database instance

### crud.js
- `createUser(userData)` - Create new user
- `getUserById(userId)` - Get user by ID
- `getAllUsers(filter, limit)` - Get all users with optional filter
- `getUserByEmail(email)` - Get user by email
- `updateUser(userId, updateData)` - Update user fields
- `deleteUser(userId)` - Delete single user
- `deleteUsers(filter)` - Delete multiple users by filter
- `countUsers(filter)` - Count documents

## Example Usage

### Using curl commands:

**Create a user:**
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice",
    "email": "alice@example.com",
    "age": 25
  }'
```

**Get all users:**
```bash
curl http://localhost:3000/api/users
```

**Update a user:**
```bash
curl -X PUT http://localhost:3000/api/users/{userId} \
  -H "Content-Type: application/json" \
  -d '{
    "age": 26
  }'
```

**Delete a user:**
```bash
curl -X DELETE http://localhost:3000/api/users/{userId}
```

## Using MongoDB Connection String

To connect to MongoDB Atlas (Cloud), update `.env`:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/
DB_NAME=crud_db
```

## Error Handling

All endpoints include comprehensive error handling:
- 400: Bad Request (missing required fields)
- 404: Not Found (user doesn't exist)
- 500: Internal Server Error

## Database Schema

Users collection document structure:
```javascript
{
  _id: ObjectId,
  name: String,          // Required
  email: String,         // Required, unique recommended
  phone: String,         // Optional
  age: Number,           // Optional
  createdAt: Date,       // Auto-generated
  updatedAt: Date        // Auto-updated
}
```

## Features

✅ Full CRUD operations (Create, Read, Update, Delete)
✅ Error handling and validation
✅ MongoDB connection management
✅ Express REST API
✅ Async/await support
✅ Environment-based configuration
✅ Graceful shutdown handling

## Dependencies

- **express**: Web framework
- **mongodb**: MongoDB official driver
- **dotenv**: Environment variable management
- **nodemon**: Development auto-reload (dev only)

## Next Steps

1. Add input validation with a library like `joi` or `zod`
2. Implement authentication (JWT)
3. Add pagination and sorting
4. Create unit tests
5. Add logging middleware
6. Implement rate limiting
