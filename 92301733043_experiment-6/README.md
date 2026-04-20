# 🚀 RESTful API — Node.js + Express + MongoDB

A production-ready RESTful API with JWT authentication, role-based access control, input validation, and full CRUD operations.

---

## 📁 Project Structure

```
src/
├── app.js                  # Express app entry point
├── config/
│   └── db.js               # MongoDB connection
├── controllers/
│   ├── authController.js   # Register, Login, Me
│   ├── productController.js# Product CRUD
│   └── userController.js   # User management
├── middleware/
│   ├── auth.js             # JWT protect + role authorize
│   ├── errorHandler.js     # Global error handler
│   └── validate.js         # express-validator middleware
├── models/
│   ├── User.js             # User schema
│   └── Product.js          # Product schema
├── routes/
│   ├── authRoutes.js
│   ├── productRoutes.js
│   └── userRoutes.js
└── validators/
    ├── authValidator.js
    └── productValidator.js
```

---

## ⚙️ Setup & Installation

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/restful_api_db
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

### 3. Start the server
```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```

---

## 🌐 API Endpoints

### Health Check
| Method | Route            | Access  |
|--------|------------------|---------|
| GET    | `/api/health`    | Public  |

### Authentication
| Method | Route                  | Access   |
|--------|------------------------|----------|
| POST   | `/api/auth/register`   | Public   |
| POST   | `/api/auth/login`      | Public   |
| GET    | `/api/auth/me`         | Private  |

### Products
| Method | Route                  | Access          |
|--------|------------------------|-----------------|
| GET    | `/api/products`        | Public          |
| GET    | `/api/products/:id`    | Public          |
| POST   | `/api/products`        | Private         |
| PUT    | `/api/products/:id`    | Private (Owner) |
| DELETE | `/api/products/:id`    | Private (Owner) |

**Query Parameters for `GET /api/products`:**
- `page` (default: 1)
- `limit` (default: 10)
- `sort` (e.g. `-price`, `createdAt`)
- `category` (`electronics`, `clothing`, `food`, `books`, `sports`, `other`)
- `minPrice`, `maxPrice`
- `search` (full-text search)

### Users
| Method | Route              | Access       |
|--------|--------------------|--------------|
| GET    | `/api/users`       | Admin only   |
| GET    | `/api/users/:id`   | Private      |
| PUT    | `/api/users/:id`   | Private/Admin|
| DELETE | `/api/users/:id`   | Admin only   |

---

## 🔐 Authentication

Include the JWT token in the `Authorization` header:
```
Authorization: Bearer <your_token>
```

---

## 📦 Technologies

| Package            | Purpose                         |
|--------------------|---------------------------------|
| `express`          | Web framework                   |
| `mongoose`         | MongoDB ODM                     |
| `jsonwebtoken`     | JWT generation & verification   |
| `bcryptjs`         | Password hashing                |
| `express-validator`| Request validation              |
| `helmet`           | Security headers                |
| `cors`             | Cross-Origin Resource Sharing   |
| `morgan`           | HTTP request logging            |
| `dotenv`           | Environment variable management |
| `nodemon`          | Dev auto-reload                 |

---

## 📝 Example Requests

### Register
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

### Login
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "secret123"
}
```

### Create Product
```json
POST /api/products
Authorization: Bearer <token>
{
  "name": "MacBook Pro",
  "description": "Apple laptop with M3 chip",
  "price": 1999.99,
  "category": "electronics",
  "stock": 15
}
```
