# API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
All protected endpoints require JWT token in header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "isActive": true,
    "profile": {},
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { /* user object */ }
}
```

---

### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "user": { /* user object */ }
}
```

---

### Update Profile
```http
PUT /auth/update-profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Doe",
  "profile": {
    "bio": "New bio",
    "phone": "123-456-7890"
  }
}
```

---

### Change Password
```http
PUT /auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "oldPassword123",
  "newPassword": "newPassword456"
}
```

---

## Post Endpoints

### Get All Posts
```http
GET /posts?page=1&limit=10&search=technology&tags=nodejs
```

**Query Parameters:**
- `page` (number) - Page number (default: 1)
- `limit` (number) - Items per page (default: 10)
- `search` (string) - Search in title/content
- `tags` (string) - Comma-separated tags

**Response (200):**
```json
{
  "success": true,
  "page": 1,
  "limit": 10,
  "pages": 5,
  "total": 48,
  "posts": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Getting Started",
      "description": "A guide",
      "content": "Full content here...",
      "author": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com",
        "profile": { "avatar": "..." }
      },
      "tags": ["nodejs", "javascript"],
      "published": true,
      "views": 150,
      "likes": ["507f1f77bcf86cd799439013"],
      "comments": [
        {
          "_id": "507f1f77bcf86cd799439014",
          "user": { /* user object */ },
          "text": "Great post!",
          "createdAt": "2024-01-15T12:00:00.000Z"
        }
      ],
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### Get Single Post
```http
GET /posts/:postId
```

**Response (200):** Same as post object above

---

### Create Post
```http
POST /posts
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My Post",
  "description": "Short description",
  "content": "Full post content here...",
  "tags": ["javascript", "nodejs"],
  "published": true
}
```

**Response (201):** Post object

---

### Update Post
```http
PUT /posts/:postId
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title",
  "published": true
}
```

---

### Delete Post
```http
DELETE /posts/:postId
Authorization: Bearer <token>
```

---

### Like Post
```http
POST /posts/:postId/like
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "liked": true,
  "likes": 15
}
```

---

### Add Comment
```http
POST /posts/:postId/comments
Authorization: Bearer <token>
Content-Type: application/json

{
  "text": "Great post!"
}
```

---

### Delete Comment
```http
DELETE /posts/:postId/comments/:commentId
Authorization: Bearer <token>
```

---

### Get User Posts
```http
GET /posts/user/:userId?page=1&limit=10
```

---

## User Endpoints

### Get User Profile
```http
GET /users/:userId
```

**Response (200):**
```json
{
  "success": true,
  "user": { /* user object */ }
}
```

---

### Get All Users (Admin Only)
```http
GET /users?page=1&limit=10
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "page": 1,
  "limit": 10,
  "pages": 2,
  "total": 15,
  "users": [ /* user objects */ ]
}
```

---

### Search Users
```http
GET /users/search?q=john&page=1&limit=10
Authorization: Bearer <token>
```

---

### Update User (Admin Only)
```http
PUT /users/:userId
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "New Name",
  "role": "admin",
  "isActive": true
}
```

---

### Delete User (Admin Only)
```http
DELETE /users/:userId
Authorization: Bearer <token>
```

---

### Deactivate User (Admin Only)
```http
PUT /users/:userId/deactivate
Authorization: Bearer <token>
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Please provide a valid email"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "statusCode": 401,
  "message": "Not authorized to access this route"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "statusCode": 403,
  "message": "User role 'user' is not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "success": false,
  "statusCode": 404,
  "message": "Post not found"
}
```

### 409 Conflict
```json
{
  "success": false,
  "statusCode": 409,
  "message": "Email already exists"
}
```

### 500 Server Error
```json
{
  "success": false,
  "statusCode": 500,
  "message": "Internal Server Error"
}
```

---

## Rate Limiting

Currently not implemented. Add `express-rate-limit`:

```bash
npm install express-rate-limit
```

Then add to server.js:
```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});

app.use('/api', limiter);
```

---

## Pagination

Default pagination: 10 items per page

**Example:**
```http
GET /posts?page=2&limit=20
```

Returns items 21-40 (if available)

---

## Sorting & Filtering

Posts are sorted by creation date (newest first).

Filter by tags:
```http
GET /posts?tags=javascript,nodejs
```

Search by title/content:
```http
GET /posts?search=nodejs
```

---

## Testing

Use Postman, Curl, or VS Code REST Client

**Example with curl:**
```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"pass123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"pass123"}'

# Get Posts
curl http://localhost:3000/api/posts
```

---

## Best Practices

1. ✅ Always include `Content-Type: application/json` header
2. ✅ Use proper HTTP methods (GET, POST, PUT, DELETE)
3. ✅ Include token for protected routes
4. ✅ Check response status codes
5. ✅ Handle errors properly
6. ✅ Validate input on client side
7. ✅ Don't expose sensitive data

---

For more details, check the source code or run `npm run dev` to test locally.
