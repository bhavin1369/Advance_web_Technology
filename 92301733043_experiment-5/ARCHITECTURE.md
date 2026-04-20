# Architecture & Design

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      Client (Browser)                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │        Vanilla JavaScript Frontend                   │  │
│  │  ┌─────────────┬──────────────┬────────────────┐    │  │
│  │  │  index.html │ create.html  │ profile.html   │    │  │
│  │  └─────────────┴──────────────┴────────────────┘    │  │
│  │  ┌─────────────────────────────────────────────┐    │  │
│  │  │ JS Modules                                  │    │  │
│  │  │ - api.js (API Client)                       │    │  │
│  │  │ - auth.js (Auth Manager)                    │    │  │
│  │  │ - postManager.js (Post Management)          │    │  │
│  │  │ - utils.js (Utilities)                      │    │  │
│  │  └─────────────────────────────────────────────┘    │  │
│  │  ┌─────────────────────────────────────────────┐    │  │
│  │  │ CSS: style.css (Responsive Design)          │    │  │
│  │  └─────────────────────────────────────────────┘    │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────────────┬───────────────────────────────────┘
                           │ HTTP/REST (JSON)
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                  Express.js Server                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Middleware Stack                        │  │
│  │  - Body Parser & Compression                        │  │
│  │  - CORS & Security (Helmet)                         │  │
│  │  - Morgan Logging                                   │  │
│  │  - JWT Authentication                              │  │
│  │  - Input Validation                                │  │
│  │  - Error Handling                                  │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                 Routes (RESTful API)                 │  │
│  │  /api/auth    /api/posts    /api/users             │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │            Controllers (MVC Layer)                   │  │
│  │  - authController.js                               │  │
│  │  - postController.js                               │  │
│  │  - userController.js                               │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │            Models (Data Layer)                       │  │
│  │  - User.js (Mongoose Schema)                        │  │
│  │  - Post.js (Mongoose Schema)                        │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────────────┬───────────────────────────────────┘
                           │ MongoDB Driver
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                   MongoDB Database                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │            Collections                               │  │
│  │  - users     (with indexes)                         │  │
│  │  - posts     (with indexes)                         │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## MVC Architecture

### Model Layer (`src/models/`)
- **User.js**: User schema with validation & password hashing
- **Post.js**: Post schema with relationships

```
User
├── name (String)
├── email (String, unique)
├── password (String, hashed)
├── role (String: admin/user)
├── profile (Object)
└── timestamps

Post
├── title (String)
├── content (String)
├── author (ObjectId → User)
├── tags (Array)
├── published (Boolean)
├── likes (Array of UserIds)
├── comments (Array of Objects)
└── timestamps
```

### Controller Layer (`src/controllers/`)
- **authController.js**: User registration, login, profile updates
- **postController.js**: CRUD operations, likes, comments
- **userController.js**: User management, search, admin functions

Each controller:
1. Receives request data
2. Validates input
3. Interacts with models
4. Returns formatted response

### Routes Layer (`src/routes/`)
- **authRoutes.js**: Authentication endpoints
- **postRoutes.js**: Post endpoints
- **userRoutes.js**: User endpoints

Routes define:
- HTTP method
- Path
- Middleware (validation, auth)
- Controller action

## Authentication Flow

```
User Input
    ↓
Validate Email/Password
    ↓
Find User in Database
    ↓
Compare Passwords (bcrypt)
    ↓
Generate JWT Token
    ↓
Return Token to Client
    ↓
Store in localStorage
    ↓
Include in API Requests
    ↓
Middleware Validates Token
    ↓
Allow/Deny Request
```

## Data Flow Example: Create Post

```
User Form (create.html)
    ↓
postManager.createPost()
    ↓
api.createPost()
    ↓
POST /api/posts (with JWT)
    ↓
authMiddleware (verify token)
    ↓
validationMiddleware (validate data)
    ↓
postController.createPost()
    ↓
Post.create() (mongoose)
    ↓
MongoDB Insert
    ↓
Response with Post Object
    ↓
Client UI Update
```

## Security Layers

1. **Transport**: HTTPS (in production)
2. **Authentication**: JWT tokens
3. **Authorization**: Role-based access control
4. **Input**: Validation & sanitization
5. **Hashing**: bcrypt for passwords
6. **Headers**: Helmet for security headers
7. **CORS**: Cross-origin protection

## Performance Optimizations

### Database
- Indexes on frequently queried fields
- Pagination (default 10 items)
- Selective field loading
- Connection pooling

### Server
- Response compression
- Static file serving
- Middleware optimization
- Efficient query building

### Frontend
- Lazy loading ready
- Minified CSS/JS
- DOM caching
- Debouncing/throttling

## Scalability Considerations

### Horizontal Scaling
- Stateless server design
- JWT for distributed auth
- Can run behind load balancer

### Vertical Scaling
- Database indexing
- Query optimization
- Caching (Redis ready)
- Connection pooling

### Future Enhancements
- Add Redis for caching
- Implement rate limiting
- Add background jobs (Bull)
- WebSocket for real-time features
- CDN for static assets
- Search engine (Elasticsearch)

## Error Handling Strategy

```
Request Error
    ↓
Validation Error?
├─ YES → Return 400 with message
└─ NO → Continue
    ↓
Authentication Error?
├─ YES → Return 401
└─ NO → Continue
    ↓
Authorization Error?
├─ YES → Return 403
└─ NO → Continue
    ↓
Resource Not Found?
├─ YES → Return 404
└─ NO → Continue
    ↓
Server Error?
├─ YES → Return 500 with generic message
└─ NO → Return success
```

## Deployment Architecture

### Development
```
Local Machine
├── Node.js Server (port 3000)
├── MongoDB (local)
└── File System
```

### Production
```
Internet → CDN (static) → Load Balancer
                             ↓
                    ┌────────┴────────┐
                    ↓                 ↓
            Node.js Server 1  Node.js Server 2
                    ↓                 ↓
                    └────────┬────────┘
                             ↓
                    MongoDB Replica Set
                    (Primary + Secondaries)
```

## Code Organization Principles

1. **Separation of Concerns**: Models, Controllers, Routes separate
2. **DRY (Don't Repeat Yourself)**: Reusable utilities & middleware
3. **Single Responsibility**: Each function has one purpose
4. **Error Handling**: Consistent error responses
5. **Validation**: Input validation at middleware level
6. **Async/Await**: Modern async patterns
7. **Comments**: Clear documentation of complex logic

## API Response Format

All responses follow this format:

```json
{
  "success": true/false,
  "statusCode": 200,
  "message": "...",
  "data": { ... }
}
```

Errors include:
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error description"
}
```

This ensures consistency and predictable client-side handling.
