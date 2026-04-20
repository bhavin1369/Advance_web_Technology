# Full-Stack Web Application

A modern, production-ready full-stack web application built with Node.js, Express, MongoDB, and vanilla JavaScript.

## 🚀 Features

- **Backend**: Node.js + Express with MVC architecture
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT-based secure authentication
- **Security**: Bcrypt password hashing, input validation, CORS, Helmet middleware
- **Performance**: Compression, caching-ready, pagination, filtering
- **Frontend**: Modern vanilla JavaScript (no frameworks)
- **API**: RESTful endpoints with complete CRUD operations
- **Code Quality**: Clean, modular, well-organized structure

## 📁 Project Structure

```
fullstack-app/
├── public/                    # Frontend static files
│   ├── css/
│   │   └── style.css         # Global styles
│   ├── js/
│   │   ├── api.js           # API client
│   │   ├── auth.js          # Auth manager
│   │   ├── utils.js         # Utility functions
│   │   └── postManager.js   # Post management
│   ├── index.html           # Home page
│   ├── create.html          # Create post page
│   └── profile.html         # User profile page
├── src/
│   ├── config/
│   │   ├── config.js        # Environment config
│   │   └── database.js      # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Auth logic
│   │   ├── postController.js  # Post logic
│   │   └── userController.js  # User logic
│   ├── models/
│   │   ├── User.js          # User schema
│   │   └── Post.js          # Post schema
│   ├── routes/
│   │   ├── authRoutes.js    # Auth endpoints
│   │   ├── postRoutes.js    # Post endpoints
│   │   └── userRoutes.js    # User endpoints
│   ├── middleware/
│   │   ├── auth.js          # JWT auth middleware
│   │   ├── validation.js    # Input validation
│   │   └── errorHandler.js  # Error handling
│   └── utils/
│       └── appError.js      # Error utilities
├── scripts/
│   └── seedData.js          # Database seeding
├── server.js                # Entry point
├── package.json
├── .env.example
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

Edit `.env`:
```
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/fullstack-app
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
BCRYPT_ROUNDS=10
CORS_ORIGIN=http://localhost:3000
```

### 3. Seed Database (Optional)

```bash
npm run seed
```

This creates sample users and posts:
- **Admin**: john@example.com / password123
- **User**: jane@example.com / password123

### 4. Start Development Server

```bash
npm run dev
```

Server runs at: `http://localhost:3000`

### 5. Build for Production

```bash
npm run build
npm start
```

## 🔐 Security Features

✅ JWT token-based authentication
✅ Password hashing with bcryptjs
✅ Input validation with express-validator
✅ CORS protection
✅ Helmet security headers
✅ Protected routes and authorization
✅ Error handling without exposing stack traces
✅ Database indexing for performance

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `PUT /api/auth/update-profile` - Update profile (protected)
- `PUT /api/auth/change-password` - Change password (protected)
- `POST /api/auth/logout` - Logout (protected)

### Posts
- `GET /api/posts` - Get all published posts
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create post (protected)
- `PUT /api/posts/:id` - Update post (protected)
- `DELETE /api/posts/:id` - Delete post (protected)
- `POST /api/posts/:id/like` - Like post (protected)
- `POST /api/posts/:id/comments` - Add comment (protected)
- `DELETE /api/posts/:id/comments/:commentId` - Delete comment (protected)

### Users
- `GET /api/users/:id` - Get user profile
- `GET /api/users` - Get all users (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)
- `GET /api/users/search?q=query` - Search users

## 🔑 Authentication Flow

1. User registers/logs in
2. Server returns JWT token
3. Token stored in localStorage
4. Token sent in `Authorization: Bearer <token>` header
5. Middleware validates token on protected routes
6. Automatic logout on token expiry

## 📊 Database Schema

### User
```javascript
{
  name: String,
  email: String,
  password: String (hashed),
  role: 'user' | 'admin',
  isActive: Boolean,
  profile: {
    avatar: String,
    bio: String,
    phone: String
  },
  timestamps
}
```

### Post
```javascript
{
  title: String,
  content: String,
  description: String,
  author: ObjectId (ref: User),
  tags: [String],
  published: Boolean,
  views: Number,
  likes: [ObjectId],
  comments: [{
    user: ObjectId,
    text: String,
    createdAt: Date
  }],
  timestamps
}
```

## 🎨 Frontend Features

- Responsive design (mobile-first)
- Clean, modern UI with CSS Grid & Flexbox
- Real-time form validation
- Toast notifications
- Modal dialogs
- Pagination
- Authentication state management
- Post creation and management
- User profiles

## 📈 Performance Optimizations

- Response compression
- Database indexing
- Pagination (10 items default)
- Filtering and searching
- Token-based sessions (no server-side storage)
- Lazy loading ready
- Minified CSS and JS

## 🧪 Testing Credentials

After seeding database:

**Admin User:**
- Email: `john@example.com`
- Password: `password123`

**Regular User:**
- Email: `jane@example.com`
- Password: `password123`

## 📦 Dependencies

### Backend
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `jsonwebtoken` - JWT handling
- `bcryptjs` - Password hashing
- `express-validator` - Input validation
- `cors` - Cross-origin requests
- `helmet` - Security headers
- `morgan` - HTTP logging
- `compression` - Response compression
- `dotenv` - Environment variables

### Development
- `nodemon` - Auto-restart on file changes

## 🚀 Deployment

### Environment Variables
Update `.env` for production:
```
NODE_ENV=production
MONGODB_URI=mongodb+srv://...
JWT_SECRET=generate_strong_secret
CORS_ORIGIN=https://yourdomain.com
```

### Platform Options
- **VPS (AWS EC2, DigitalOcean)**
- **PaaS (Heroku, Railway, Render)**
- **Serverless (AWS Lambda, Firebase)**

### Production Checklist
- ✅ Set strong JWT_SECRET
- ✅ Use HTTPS
- ✅ Enable CORS properly
- ✅ Set NODE_ENV=production
- ✅ Use MongoDB Atlas (cloud)
- ✅ Enable rate limiting
- ✅ Set up monitoring/logging
- ✅ Backup database regularly

## 🤝 Contributing

This is a learning project. Feel free to extend and modify!

## 📝 License

MIT License

## 🆘 Troubleshooting

**MongoDB Connection Error**
- Check MongoDB is running
- Verify MONGODB_URI in .env

**Port Already in Use**
- Change PORT in .env
- Or kill process: `lsof -ti:3000 | xargs kill -9`

**JWT Errors**
- Ensure token format: `Bearer <token>`
- Check JWT_SECRET is set
- Token may be expired

**CORS Errors**
- Update CORS_ORIGIN in .env
- Check browser console for detail

## 📞 Support

For issues or questions:
1. Check error messages in console
2. Review API response
3. Check environment variables
4. Verify MongoDB connection

Happy Coding! 🚀
