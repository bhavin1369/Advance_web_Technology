# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Prerequisites
- ✅ MongoDB running on `localhost:27017`
- ✅ Node.js installed
- ✅ Your database `crud_db` with `user` collection exists

---

## Step 1: Setup Backend (Terminal 1)

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

**Expected output:**
```
✓ MongoDB connected successfully
✓ Server running on http://localhost:5000
```

---

## Step 2: Setup Frontend (Terminal 2)

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start React app
npm start
```

**Expected output:**
```
Compiled successfully!
You can now view crud-frontend in the browser.
Local:            http://localhost:3000
```

---

## Step 3: Open in Browser

🎉 Go to: **http://localhost:3000**

---

## ✨ Features Available

| Feature | How to Use |
|---------|-----------|
| **Create User** | Fill the form on the left and click "Add User" |
| **View Users** | See all users in the table on the right |
| **Edit User** | Click "Edit" button on any user row |
| **Delete User** | Click "Delete" button to remove a user |

---

## 📝 Example: Create a User

1. Fill in the form:
   - **Name:** John Doe
   - **Email:** john@example.com
   - **Phone:** 1234567890
   - **Age:** 28
   - **City:** New York

2. Click "Add User" button

3. User appears in the table below!

---

## 🔍 API Endpoints (Test with Postman)

### Get All Users
```
GET http://localhost:5000/api/users
```

### Create User
```
POST http://localhost:5000/api/users
Body (JSON):
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "0987654321",
  "age": 25,
  "city": "Los Angeles"
}
```

### Update User
```
PUT http://localhost:5000/api/users/:id
Body (JSON):
{
  "name": "Updated Name",
  "city": "Boston"
}
```

### Delete User
```
DELETE http://localhost:5000/api/users/:id
```

---

## ⚠️ Common Issues & Solutions

### Issue: "MongoDB connection error"
**Solution:** Make sure MongoDB is running
```bash
mongod
```

### Issue: "Port 5000 already in use"
**Solution:** Kill the process
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Issue: "Cannot find module" in backend
**Solution:** Reinstall dependencies
```bash
cd backend
rm -rf node_modules
npm install
```

### Issue: CORS Error in frontend
**Solution:** Make sure backend is running on port 5000

---

## 📚 File Structure

```
backend/
├── models/User.js           ← Database schema
├── controllers/userController.js  ← CRUD logic
├── routes/userRoutes.js     ← API endpoints
├── server.js                ← Main server file
└── .env                     ← Configuration

frontend/
├── src/
│   ├── components/UserForm.js    ← Add/Edit form
│   ├── components/UserList.js    ← Display users
│   ├── services/userService.js   ← API calls
│   ├── App.js               ← Main component
│   └── index.js             ← Entry point
└── public/index.html        ← HTML template
```

---

## 🎯 Next Steps

1. ✅ Test all CRUD operations
2. ✅ Try editing and deleting users
3. ✅ Check MongoDB to see saved data
4. ✅ Customize styling in `UserForm.css` and `UserList.css`
5. ✅ Add more fields to the user form

---

## 📞 Need Help?

Check the main [README.md](README.md) for more details and troubleshooting!

Happy coding! 🚀
