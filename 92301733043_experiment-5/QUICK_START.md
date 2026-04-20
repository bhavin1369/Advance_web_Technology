# Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Prerequisites
- Node.js v14+ 
- MongoDB (local or Atlas)

---

## Option 1: Local Development

### Step 1: Setup
```bash
# Windows
setup.bat

# Mac/Linux
bash setup.sh

# Or manual
npm install
cp .env.example .env
```

### Step 2: Configure MongoDB

**Option A: Local MongoDB**
Edit `.env`:
```
MONGODB_URI=mongodb://localhost:27017/fullstack-app
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Edit `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/fullstack-app
```

### Step 3: Start Server
```bash
npm run dev
```

Server running at: **http://localhost:3000**

### Step 4: Seed Data (Optional)
```bash
npm run seed
```

Test Credentials:
- Email: `john@example.com` | Password: `password123`
- Email: `jane@example.com` | Password: `password123`

---

## Option 2: Docker (All-in-One)

### Prerequisites
- Docker & Docker Compose installed

### Start Everything
```bash
docker-compose up -d
```

This starts:
- ✅ Node.js server (port 3000)
- ✅ MongoDB (port 27017)

### View Logs
```bash
docker-compose logs -f app
```

### Stop Everything
```bash
docker-compose down
```

---

## Option 3: Production Deployment

### Deploy to Railway (Easiest)
1. Push to GitHub
2. Connect at https://railway.app
3. Set environment variables
4. Deploy!

### Deploy to VPS
See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed steps

---

## 📝 First Steps

### 1. Login/Register
- Click "Login" button
- Register new account or use test credentials

### 2. Create Post
- Click "Create Post"
- Fill in title, content, tags
- Click "Create"

### 3. Like & Comment
- View posts on home page
- Like posts
- Add comments (feature ready in full version)

### 4. Manage Profile
- Go to Profile
- Edit name, bio, phone
- View your posts

---

## 🔧 Common Commands

```bash
# Development
npm run dev         # Start with file watching

# Production
npm start          # Start server
npm run build      # Build for production

# Database
npm run seed       # Seed sample data

# Testing
npm run test       # Run tests (if added)
```

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `.env` | Configuration (create from `.env.example`) |
| `server.js` | Entry point |
| `src/` | Application code |
| `public/` | Frontend files |
| `README.md` | Full documentation |
| `API.md` | API endpoints documentation |
| `DEPLOYMENT.md` | Deployment guide |

---

## ⚠️ Troubleshooting

### "MongoDB Connection Error"
```bash
# Check MongoDB is running
mongosh

# Or update MONGODB_URI in .env to valid connection string
```

### "Port 3000 Already in Use"
```bash
# Change in .env
PORT=3001
```

### "Module Not Found"
```bash
rm -rf node_modules
npm install
```

### "CORS Error"
```bash
# Update .env
CORS_ORIGIN=http://localhost:3000
```

---

## 📚 Documentation

- **[README.md](README.md)** - Full project documentation
- **[API.md](API.md)** - Complete API endpoints
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System architecture
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Deployment guides

---

## 🌐 API Quick Reference

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/api/auth/register` | No | Register user |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/posts` | No | Get all posts |
| POST | `/api/posts` | Yes | Create post |
| PUT | `/api/posts/:id` | Yes | Update post |
| DELETE | `/api/posts/:id` | Yes | Delete post |

See [API.md](API.md) for complete reference.

---

## 🔐 Security Notes

⚠️ Before Production:
- [ ] Change `JWT_SECRET` in `.env`
- [ ] Use HTTPS
- [ ] Set strong passwords
- [ ] Enable MongoDB authentication
- [ ] Configure CORS properly
- [ ] Add rate limiting
- [ ] Set up monitoring

---

## 💡 Tips

1. **Keep .env safe** - Never commit to git
2. **Test API** - Use Postman or VS Code REST Client
3. **Check logs** - `npm run dev` shows all requests
4. **Database** - MongoDB Atlas is free tier friendly
5. **Mobile** - App is fully responsive

---

## 🆘 Help

### Check Status
```bash
curl http://localhost:3000/api/health
```

### View Server Logs
```bash
# In same terminal, you'll see all requests and errors
```

### Debug Frontend
- Open browser DevTools (F12)
- Check Console for errors
- Check Network tab for API calls

---

## 🎯 Next Steps

1. ✅ Get server running
2. ✅ Create account & post
3. 📖 Read full documentation
4. 🔧 Customize for your needs
5. 🚀 Deploy to production

---

## 📞 Support Resources

- [Node.js Docs](https://nodejs.org/docs/)
- [Express Guide](https://expressjs.com/)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [JWT.io](https://jwt.io/)

---

**Ready to code? Start with `npm run dev`** 🚀
