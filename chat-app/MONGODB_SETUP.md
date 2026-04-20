# MongoDB Setup Guide

## Prerequisites

MongoDB must be running on your system. Choose one of the following options:

### Option 1: Local MongoDB (Recommended for Development)

1. **Install MongoDB Community Edition**
   - Windows: Download from https://www.mongodb.com/try/download/community
   - Follow the installer instructions
   - MongoDB will run as a service on `localhost:27017`

2. **Start MongoDB**
   ```bash
   # Windows - if installed as service, it starts automatically
   # Or manually start mongod from MongoDB bin directory
   mongod
   ```

### Option 2: MongoDB Atlas (Cloud)

1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

## Configuration

### Environment Variable

Set your MongoDB connection URI (default is `localhost:27017`):

**Windows PowerShell:**

```powershell
$env:MONGO_URI = "mongodb://localhost:27017"
npm start
```

**Windows Command Prompt:**

```cmd
set MONGO_URI=mongodb://localhost:27017
npm start
```

**Using MongoDB Atlas:**

```powershell
$env:MONGO_URI = "mongodb+srv://username:password@cluster.mongodb.net/chat_app"
npm start
```

## Running the App

1. Make sure MongoDB is running (local or Atlas)
2. Update `package.json` if needed - add `"start": "node server.js"` script
3. Run the app:
   ```bash
   npm run dev  # For Vite frontend
   ```
   In another terminal:
   ```bash
   npm start  # For Node.js server
   ```

## Database Collections

The app automatically creates three collections:

- **users** - Stores online users
  - `socketId` (unique)
  - `username`
  - `joinedAt`
  - `status`

- **messages** - Stores public chat messages
  - `username`
  - `message`
  - `createdAt`
  - `updatedAt`

- **private_messages** - Stores private messages
  - `fromId`, `from`
  - `toId`, `to`
  - `message`
  - `read`
  - `createdAt`

## Troubleshooting

- **Connection refused?** - Make sure MongoDB is running
- **Authentication failed?** - Check your connection string and credentials
- **Collections not created?** - Permissions issue, check MongoDB user privileges

## Commands to Add to package.json

Add this script to `package.json` for easy startup:

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "vite",
    "build": "vite build"
  }
}
```
