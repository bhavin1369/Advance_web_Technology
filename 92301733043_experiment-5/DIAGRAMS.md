# 📊 System Architecture Diagrams

## High-Level System Architecture

```
┌────────────────────────────────────────────────────────────────┐
│                        USER BROWSER                             │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                   Web Application                        │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │ HTML Pages                                          │ │  │
│  │  │ - index.html (posts feed)                          │ │  │
│  │  │ - create.html (new post)                           │ │  │
│  │  │ - profile.html (user profile)                      │ │  │
│  │  └─────────────────────────────────────────────────────┘ │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │ JavaScript Modules                                  │ │  │
│  │  │ - api.js (HTTP client)                             │ │  │
│  │  │ - auth.js (state management)                       │ │  │
│  │  │ - postManager.js (business logic)                  │ │  │
│  │  │ - utils.js (helpers)                               │ │  │
│  │  └─────────────────────────────────────────────────────┘ │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │ CSS Styling                                         │ │  │
│  │  │ - Responsive Design                                 │ │  │
│  │  │ - Mobile First                                      │ │  │
│  │  └─────────────────────────────────────────────────────┘ │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │ Local Storage                                       │ │  │
│  │  │ - JWT Token                                         │ │  │
│  │  │ - User Preferences                                  │ │  │
│  │  └─────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────┘  │
│                          ↕ HTTPS/JSON                          │
└────────────────────────────────────────────────────────────────┘
                              ↓
┌────────────────────────────────────────────────────────────────┐
│                    EXPRESS.JS SERVER                            │
│                    (http://localhost:3000)                      │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Request Pipeline                                          │  │
│  │ 1. Body Parser              (parse JSON)                  │  │
│  │ 2. Compression              (gzip response)               │  │
│  │ 3. CORS                     (cross-origin)                │  │
│  │ 4. Helmet                   (security headers)            │  │
│  │ 5. Morgan                   (logging)                     │  │
│  │ 6. Authentication           (JWT validation)              │  │
│  │ 7. Validation               (input validation)            │  │
│  │ 8. Rate Limiting            (ready to add)                │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ REST API Routes (20+ endpoints)                           │  │
│  │                                                            │  │
│  │ /api/auth        ─→ Authentication                        │  │
│  │ /api/posts       ─→ Blog Posts CRUD                       │  │
│  │ /api/users       ─→ User Management                       │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            ↓                                    │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ MVC Controllers (business logic)                          │  │
│  │                                                            │  │
│  │ authController      loginUser()                           │  │
│  │                     registerUser()                        │  │
│  │                     updateProfile()                       │  │
│  │                                                            │  │
│  │ postController      getPosts()                            │  │
│  │                     createPost()                          │  │
│  │                     updatePost()                          │  │
│  │                     deletePost()                          │  │
│  │                     likePost()                            │  │
│  │                                                            │  │
│  │ userController      getUser()                             │  │
│  │                     getAllUsers()                         │  │
│  │                     updateUser()                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            ↓                                    │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Mongoose Models (data layer)                             │  │
│  │                                                            │  │
│  │ User Schema                 Post Schema                   │  │
│  │ ├─ name                     ├─ title                      │  │
│  │ ├─ email                    ├─ content                    │  │
│  │ ├─ password (hashed)        ├─ author (ObjectId)         │  │
│  │ ├─ role                     ├─ tags                       │  │
│  │ ├─ profile                  ├─ likes                      │  │
│  │ └─ timestamps               ├─ comments                   │  │
│  │                             └─ timestamps                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            ↓ Mongoose Driver                   │
└────────────────────────────────────────────────────────────────┘
                              ↓
┌────────────────────────────────────────────────────────────────┐
│                   MONGODB DATABASE                              │
│              (mongodb://localhost:27017)                        │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Collections                                               │  │
│  │                                                            │  │
│  │ users                   posts                             │  │
│  │ ├─ _id                  ├─ _id                           │  │
│  │ ├─ name                 ├─ title                         │  │
│  │ ├─ email (unique)       ├─ content                       │  │
│  │ ├─ password             ├─ author_id                     │  │
│  │ ├─ role                 ├─ tags                          │  │
│  │ ├─ profile {}           ├─ likes []                      │  │
│  │ └─ createdAt            ├─ comments []                   │  │
│  │                         └─ createdAt                     │  │
│  │                                                            │  │
│  │ Indexes (Performance)                                     │  │
│  │ - users: email                                            │  │
│  │ - posts: author, tags, createdAt                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Connection Pool                                           │  │
│  │ - Max 10 connections                                      │  │
│  │ - Automatic reconnection                                  │  │
│  │ - Query optimization                                      │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────┘
```

---

## Authentication Flow Diagram

```
CLIENT                              SERVER                       DATABASE
  │                                   │                              │
  │──── POST /auth/register ────────→ │                              │
  │      {name, email, password}      │                              │
  │                                   ├─ Hash password              │
  │                                   ├─ Validate input              │
  │                                   │                              │
  │                                   │──→ Create User ─────────────→ │
  │                                   │                        User added
  │                                   │← Read User ─────────────────│
  │                                   │                              │
  │                                   ├─ Generate JWT               │
  │← {token, user} ─────────────────── │                              │
  │      Store token (localStorage)    │                              │
  │                                   │                              │
  ├─────────────────────────────────────────────────────────────────┤
  │                                                                  │
  │──── POST /posts ────────────────→ │                              │
  │      {title, content}             ├─ Verify JWT                 │
  │      Authorization: Bearer token  ├─ Validate input              │
  │                                   │                              │
  │                                   │──→ Create Post ────────────→ │
  │                                   │                       Post added
  │                                   │← Read Post ────────────────│
  │                                   │                              │
  │← {post} ──────────────────────────│                              │
  │      Create UI element            │                              │
  │                                   │                              │
  ├─────────────────────────────────────────────────────────────────┤
  │                                                                  │
  │──── GET /posts ─────────────────→ │                              │
  │      ?page=1&limit=10             ├─ Query with pagination      │
  │                                   │                              │
  │                                   │──→ Read Posts (10) ────────→ │
  │                                   │                       Query results
  │                                   │← Query results ────────────│
  │                                   │                              │
  │← {posts []} ─────────────────────│                              │
  │      Render posts list            │                              │
```

---

## Data Model Relationships

```
┌─────────────────────┐
│       USER          │
├─────────────────────┤
│ _id (ObjectId)      │
│ name (String)       │
│ email (String)      │
│ password (String)   │
│ role (String)       │
│ profile {           │
│   bio, phone        │
│ }                   │
│ createdAt           │
└──────┬──────────────┘
       │ (1..n) ──────┐
       │               ↓
       │         ┌──────────────────────┐
       │         │       POST           │
       │         ├──────────────────────┤
       │         │ _id (ObjectId)       │
       │         │ title (String)       │
       │         │ content (String)     │
       │         │ author (User._id)    │ ← Foreign Key
       │         │ tags [String]        │
       │         │ published (Boolean)  │
       │         │ views (Number)       │
       │         │ likes [User._id]     │
       │         │ comments [          │ ← Nested Array
       │         │   {                 │
       │         │     user: User._id  │
       │         │     text: String    │
       │         │     createdAt: Date │
       │         │   }                 │
       │         │ ]                   │
       │         │ createdAt           │
       │         └──────────────────────┘
       │
       └─ (1) Has many (n) posts
       └─ (n) Can like (n) posts
       └─ (n) Can comment on (n) posts
```

---

## Request/Response Cycle

```
CLIENT REQUEST
   │
   ├─ Method (GET, POST, PUT, DELETE)
   ├─ URL (/api/posts)
   ├─ Headers
   │  ├─ Authorization: Bearer <JWT>
   │  ├─ Content-Type: application/json
   │  └─ CORS Headers
   └─ Body (JSON data if POST/PUT)
      │
      ↓
EXPRESS MIDDLEWARE
   │
   ├─1. Body Parser        → Parse JSON body
   ├─2. Compression        → Prepare gzip
   ├─3. CORS               → Check origin
   ├─4. Helmet             → Add security headers
   ├─5. Logger (Morgan)    → Log request
   ├─6. Auth Middleware    → Verify JWT
   ├─7. Validation         → Validate input
   └─8. Router             → Route to handler
      │
      ↓
CONTROLLER
   │
   ├─ Extract data from request
   ├─ Business logic
   ├─ Database queries
   └─ Format response
      │
      ↓
RESPONSE
   │
   ├─ Status Code (200, 201, 400, 401, 500)
   ├─ Headers
   │  ├─ Content-Type: application/json
   │  ├─ X-Powered-By: Express
   │  └─ Security Headers
   └─ Body
      ├─ success (boolean)
      ├─ statusCode (number)
      ├─ message (string)
      └─ data (object/array)
         │
         ↓
      BROWSER
         │
         ├─ Parse JSON
         ├─ Update DOM
         ├─ Show toast notification
         └─ Update UI
```

---

## Deployment Architecture

```
┌─ PRODUCTION ENVIRONMENT ────────────────────────────────────────┐
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              LOAD BALANCER                               │  │
│  │         (Distribute traffic)                             │  │
│  └─────────────┬────────────────┬────────────────┘          │
│                │                │                            │
│        ┌───────┴────────┐ ┌─────┴────────┐                 │
│        ↓                ↓ ↓                ↓                 │
│    ┌────────┐  ┌──────────┐  ┌────────┐                     │
│    │ Server │  │ Server   │  │ Server │ (Node + Express)   │
│    │  #1    │  │  #2      │  │  #3    │                    │
│    └────────┘  └──────────┘  └────────┘                     │
│       │            │             │                           │
│       │            ↓             │  Session/Cache (optional)│
│       │         ┌──────────────┐ │                           │
│       │         │   Redis      │─┤ (Optional caching)       │
│       │         └──────────────┘ │                           │
│       │                           │                           │
│       └───────────────┬───────────┘                          │
│                       ↓                                       │
│              ┌──────────────────┐                             │
│              │   MongoDB        │                             │
│              │  Replica Set     │                             │
│              │ ┌──────┐────────┐                             │
│              │ │Primary│Secondary                            │
│              │ └──────┘────────┘                             │
│              │ (Automatic failover)                           │
│              └──────────────────┘                             │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Monitoring & Logging                                     │  │
│  │ - PM2 Monitoring                                         │  │
│  │ - Application Logs                                       │  │
│  │ - Error Tracking                                         │  │
│  │ - Performance Metrics                                    │  │
│  └──────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

---

## File Upload & Processing (Ready for Enhancement)

```
User Browser
    │
    ├─ Select file
    │
    ├─ POST /api/upload
    │  ├─ Validate file type
    │  ├─ Check file size
    │  │
    │  └─ Upload to S3 / Cloudinary
    │     │
    │     ├─ Generate secure URL
    │     │
    │     └─ Save reference in MongoDB
    │
    └─ Get URL for display
```

---

## Caching Strategy (Ready for Enhancement)

```
Request
  │
  ├─ Check Redis Cache
  │  ├─ Found?
  │  │  └─ Return cached data (fast!)
  │  │
  │  └─ Not found?
  │     │
  │     ├─ Query Database
  │     │
  │     ├─ Serialize response
  │     │
  │     ├─ Store in Redis (TTL: 1 hour)
  │     │
  │     └─ Return to client
```

---

## Error Handling Flow

```
Request Error
    │
    ├─ Input Validation Error?
    │  └─ 400 Bad Request
    │
    ├─ Authentication Error?
    │  └─ 401 Unauthorized
    │
    ├─ Authorization Error?
    │  └─ 403 Forbidden
    │
    ├─ Resource Not Found?
    │  └─ 404 Not Found
    │
    ├─ Duplicate Resource?
    │  └─ 409 Conflict
    │
    ├─ Server Error?
    │  ├─ Log error details
    │  ├─ Alert team
    │  └─ 500 Internal Server Error
    │
    └─ Send formatted error response
```

---

These diagrams represent the **complete system architecture** of the application.

Every piece works together to create a **secure, scalable, and maintainable full-stack web application**.

🚀 Ready to deploy!
