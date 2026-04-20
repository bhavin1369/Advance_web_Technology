# Library Management System - API Documentation

## Base URL
```
http://localhost:3001/api
```

## Authentication
Include JWT token in the `Authorization` header:
```
Authorization: Bearer <your-jwt-token>
```

---

## 1. Authentication Endpoints

### Register User
```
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
  "message": "User registered successfully",
  "user": {
    "id": "user_1",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "member",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### Login User
```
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
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_1",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "member"
  }
}
```

---

## 2. Book Endpoints

### Get All Books
```
GET /books
Authorization: Not required
```

**Response (200):**
```json
{
  "message": "Books retrieved successfully",
  "count": 5,
  "books": [
    {
      "id": "book_1",
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "isbn": "9780743273565",
      "totalCopies": 3,
      "availableCopies": 2,
      "category": "Fiction",
      "publishedYear": 1925,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### Get Book by ID
```
GET /books/:bookId
Authorization: Not required

Example:
GET /books/book_1
```

**Response (200):**
```json
{
  "message": "Book retrieved successfully",
  "book": {
    "id": "book_1",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "9780743273565",
    "totalCopies": 3,
    "availableCopies": 2,
    "category": "Fiction",
    "publishedYear": 1925
  }
}
```

### Search Books
```
GET /books/search?query=gatsby
Authorization: Not required

Query Parameters:
- query (string, required): Search term (title, author, or ISBN)
```

**Response (200):**
```json
{
  "message": "Search results",
  "count": 1,
  "results": [
    {
      "id": "book_1",
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "isbn": "9780743273565",
      "totalCopies": 3,
      "availableCopies": 2,
      "category": "Fiction",
      "publishedYear": 1925
    }
  ]
}
```

### Create Book
```
POST /books
Authorization: Required (Librarian, Admin only)
Content-Type: application/json

{
  "title": "1984",
  "author": "George Orwell",
  "isbn": "9780451524935",
  "totalCopies": 5,
  "category": "Fiction",
  "publishedYear": 1949
}
```

**Response (201):**
```json
{
  "message": "Book created successfully",
  "book": {
    "id": "book_2",
    "title": "1984",
    "author": "George Orwell",
    "isbn": "9780451524935",
    "totalCopies": 5,
    "availableCopies": 5,
    "category": "Fiction",
    "publishedYear": 1949,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### Update Book
```
PUT /books/:bookId
Authorization: Required (Librarian, Admin only)
Content-Type: application/json

{
  "title": "1984 - Updated",
  "category": "Science Fiction"
}
```

**Response (200):**
```json
{
  "message": "Book updated successfully",
  "book": { ... }
}
```

### Delete Book
```
DELETE /books/:bookId
Authorization: Required (Librarian, Admin only)
```

**Response (200):**
```json
{
  "message": "Book deleted successfully"
}
```

---

## 3. User Endpoints

### Get User Profile
```
GET /users/profile
Authorization: Required
```

**Response (200):**
```json
{
  "message": "Profile retrieved successfully",
  "user": {
    "id": "user_1",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "member",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### Update Profile
```
PUT /users/profile
Authorization: Required
Content-Type: application/json

{
  "name": "John Updated",
  "password": "newpassword123"
}
```

**Response (200):**
```json
{
  "message": "Profile updated successfully",
  "user": { ... }
}
```

### Get All Users
```
GET /users
Authorization: Required (Librarian, Admin only)
```

**Response (200):**
```json
{
  "message": "Users retrieved successfully",
  "count": 5,
  "users": [
    {
      "id": "user_1",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "member",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### Update User Role
```
PUT /users/:userId/role
Authorization: Required (Admin only)
Content-Type: application/json

{
  "role": "librarian"
}
```

**Response (200):**
```json
{
  "message": "User role updated successfully",
  "user": {
    "id": "user_1",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "librarian"
  }
}
```

### Delete User
```
DELETE /users/:userId
Authorization: Required (Librarian, Admin only)
```

**Response (200):**
```json
{
  "message": "User deleted successfully"
}
```

---

## 4. Transaction Endpoints

### Issue Book
```
POST /transactions/issue
Authorization: Required
Content-Type: application/json

{
  "bookId": "book_1"
}
```

**Response (201):**
```json
{
  "message": "Book issued successfully",
  "transaction": {
    "id": "transaction_1",
    "userId": "user_1",
    "bookId": "book_1",
    "issueDate": "2024-01-15T10:30:00.000Z",
    "dueDate": "2024-01-29T10:30:00.000Z",
    "returnDate": null,
    "status": "active",
    "fineAmount": 0,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### Get My Transactions
```
GET /transactions/my-transactions
Authorization: Required
```

**Response (200):**
```json
{
  "message": "Transactions retrieved successfully",
  "count": 2,
  "transactions": [ ... ]
}
```

### Get All Transactions
```
GET /transactions
Authorization: Required (Librarian, Admin only)
```

**Response (200):**
```json
{
  "message": "All transactions retrieved successfully",
  "count": 10,
  "transactions": [ ... ]
}
```

### Renew Book
```
PUT /transactions/:transactionId/renew
Authorization: Required
Content-Type: application/json

{
  "days": 7
}
```

**Response (200):**
```json
{
  "message": "Book renewed successfully",
  "transaction": {
    "id": "transaction_1",
    "userId": "user_1",
    "bookId": "book_1",
    "issueDate": "2024-01-15T10:30:00.000Z",
    "dueDate": "2024-02-05T10:30:00.000Z",
    "returnDate": null,
    "status": "active",
    "fineAmount": 0
  }
}
```

### Return Book
```
PUT /transactions/:transactionId/return
Authorization: Required
```

**Response (200):**
```json
{
  "message": "Book returned successfully",
  "transaction": { ... },
  "fineAmount": 50,
  "isOverdue": true
}
```

---

## 5. Report Endpoints

### Get Overdue Books
```
GET /reports/overdue-books
Authorization: Required (Librarian, Admin only)
```

**Response (200):**
```json
{
  "message": "Overdue books report",
  "count": 2,
  "report": [
    {
      "transactionId": "transaction_1",
      "user": {
        "id": "user_1",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "book": {
        "id": "book_1",
        "title": "The Great Gatsby",
        "author": "F. Scott Fitzgerald",
        "isbn": "9780743273565"
      },
      "issueDate": "2024-01-15T10:30:00.000Z",
      "dueDate": "2024-01-29T10:30:00.000Z",
      "daysOverdue": 5,
      "estimatedFine": 50
    }
  ]
}
```

### Get Popular Books
```
GET /reports/popular-books?limit=10
Authorization: Required (Librarian, Admin only)

Query Parameters:
- limit (number, optional): Number of books to return (default: 10)
```

**Response (200):**
```json
{
  "message": "Popular books report",
  "count": 5,
  "report": [
    {
      "bookId": "book_1",
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "isbn": "9780743273565",
      "totalIssued": 15,
      "currentAvailable": 2,
      "totalCopies": 3
    }
  ]
}
```

### Get User History
```
GET /reports/user-history/:userId
Authorization: Required (Librarian, Admin only)
```

**Response (200):**
```json
{
  "message": "User history report",
  "report": {
    "user": {
      "id": "user_1",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "member"
    },
    "transactions": [
      {
        "transactionId": "transaction_1",
        "book": {
          "id": "book_1",
          "title": "The Great Gatsby",
          "author": "F. Scott Fitzgerald",
          "isbn": "9780743273565"
        },
        "issueDate": "2024-01-15T10:30:00.000Z",
        "dueDate": "2024-01-29T10:30:00.000Z",
        "returnDate": "2024-01-28T10:30:00.000Z",
        "status": "returned",
        "fineAmount": 0
      }
    ]
  }
}
```

### Get Inventory Summary
```
GET /reports/inventory-summary
Authorization: Required (Librarian, Admin only)
```

**Response (200):**
```json
{
  "message": "Inventory summary report",
  "report": {
    "summary": {
      "totalUniqueBooks": 10,
      "totalCopies": 45,
      "totalAvailable": 25,
      "totalIssued": 20,
      "utilizationPercentage": "44.44"
    },
    "categoryWiseBreakdown": {
      "Fiction": {
        "count": 5,
        "totalCopies": 20,
        "availableCopies": 12
      },
      "Science": {
        "count": 3,
        "totalCopies": 15,
        "availableCopies": 8
      }
    }
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid input"
}
```

### 401 Unauthorized
```json
{
  "error": "Missing or invalid token"
}
```

### 403 Forbidden
```json
{
  "error": "Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |

---

## Transaction Statuses

- `active`: Book is currently issued
- `returned`: Book has been returned
- `overdue`: Book is overdue (active status but past due date)

---

## User Roles

- `member`: Regular library member (default)
- `librarian`: Can manage books and users
- `admin`: Can manage everything including roles

---

## Notes

- JWT tokens expire after 7 days
- Fine rate: Rs 10/$ per day for overdue books
- Default issue period: 14 days
- Default renewal period: 7 days
- All dates are in ISO 8601 format (UTC)
