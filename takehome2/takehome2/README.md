# Library Management System

A full-stack library management system built with **Node.js + Express** (Backend) and **React** (Frontend).

## Features

### Authentication & Authorization
- User registration and login with JWT
- Role-based access control (Admin, Librarian, Member)
- Secure password hashing with bcryptjs
- Token-based authentication

### Book Management
- Create, read, update, delete books
- Search books by title, author, or ISBN
- Track book availability (total vs available copies)
- Librarian-only operations

### User Management
- User profile management
- Role assignment (Admin, Librarian, Member)
- User CRUD operations
- Admin-only user management

### Transaction Management
- Issue books (with 14-day due date)
- Renew books (extend due date by 7 days)
- Return books (with automatic fine calculation if overdue)
- View transaction history

### Reports
- Overdue books report
- Popular books report
- User history report
- Inventory summary report

### Logging & Security
- Winston logging for all operations
- Helmet security headers
- CORS support
- Express validator for input validation
- Role-based middleware

## Project Structure

### Backend (Node.js + Express)
```
backend/
├── src/
│   ├── domain/
│   │   └── entities/          # Domain models (User, Book, Transaction)
│   ├── application/
│   │   └── use-cases/         # Business logic (Auth, Books, Users, Transactions, Reports)
│   ├── infrastructure/
│   │   ├── database/          # Database abstraction (In-memory DB)
│   │   ├── middleware/        # Auth & RBAC middleware
│   │   └── logger.js          # Winston logger
│   └── presentation/
│       ├── controllers/       # Controllers for each module
│       └── routes/            # API routes
├── server.js                  # Express server entry point
├── package.json
└── .env                       # Environment variables
```

### Frontend (React + Vite)
```
frontend/
├── src/
│   ├── components/            # Reusable components
│   ├── pages/                 # Page components
│   ├── services/              # API service (Axios)
│   ├── context/               # React context (Auth)
│   ├── styles/                # CSS files
│   ├── App.jsx
│   └── main.jsx
├── public/
├── package.json
└── vite.config.js
```

## Setup Instructions

### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in `.env`:
   ```
   PORT=3001
   JWT_SECRET=your_secret_key
   NODE_ENV=development
   ```

4. Start the server:
   ```bash
   npm run dev  # Development with nodemon
   npm start    # Production
   ```

The API will be available at `http://localhost:3001/api`

### Frontend Setup
1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:bookId` - Get book by ID
- `GET /api/books/search?query=...` - Search books
- `POST /api/books` - Create book (Librarian only)
- `PUT /api/books/:bookId` - Update book (Librarian only)
- `DELETE /api/books/:bookId` - Delete book (Librarian only)

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users` - Get all users (Librarian only)
- `DELETE /api/users/:userId` - Delete user (Librarian only)
- `PUT /api/users/:userId/role` - Update role (Admin only)

### Transactions
- `POST /api/transactions/issue` - Issue book
- `PUT /api/transactions/:transactionId/renew` - Renew book
- `PUT /api/transactions/:transactionId/return` - Return book
- `GET /api/transactions/my-transactions` - Get user's transactions
- `GET /api/transactions` - Get all transactions (Librarian only)

### Reports
- `GET /api/reports/overdue-books` - Overdue books (Librarian only)
- `GET /api/reports/popular-books` - Popular books (Librarian only)
- `GET /api/reports/user-history/:userId` - User history (Librarian only)
- `GET /api/reports/inventory-summary` - Inventory summary (Librarian only)

## Default Test User

```
Email: test@example.com
Password: password123
Role: member
```

Create an admin/librarian user through registration and then use the user management panel to assign roles.

## Technologies Used

### Backend
- **Express.js** - Web framework
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Winston** - Logging
- **Helmet** - Security headers
- **Express Validator** - Input validation
- **CORS** - Cross-origin support

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Axios** - HTTP client
- **Context API** - State management

## Architecture Highlights

1. **Clean Architecture** - Separation of concerns (domain, application, infrastructure, presentation)
2. **Use Cases** - Business logic encapsulated in use cases
3. **Role-Based Access Control** - Middleware for authorization
4. **Comprehensive Logging** - Winston logger for all operations
5. **Input Validation** - Express validator for all inputs
6. **Error Handling** - Consistent error handling across the app

## Fine Calculation
- Fine: Rs 10/$ per day for overdue books
- Calculated at return time if overdue
- Visible in transaction history

## Notes
- Uses in-memory database (can be replaced with MongoDB, PostgreSQL, etc.)
- JWT tokens stored in localStorage (frontend)
- 14-day issue period by default
- 7-day renewal period by default
- Logs stored in `/logs` directory on backend
