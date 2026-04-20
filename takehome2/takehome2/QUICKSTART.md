# Quick Start Guide

## Installation

### Option 1: Automatic Setup (Recommended)

#### Windows:
```bash
setup.bat
```

#### Linux/macOS:
```bash
chmod +x setup.sh
./setup.sh
```

### Option 2: Manual Setup

#### Backend:
```bash
cd backend
npm install
```

#### Frontend:
```bash
cd frontend
npm install
```

## Running the Application

### Start Backend Server (Terminal 1):
```bash
cd backend
npm run dev
```
- Backend runs on: http://localhost:3001
- Logs will be created in `backend/logs/` directory

### Start Frontend Development Server (Terminal 2):
```bash
cd frontend
npm run dev
```
- Frontend runs on: http://localhost:5173
- Open http://localhost:5173 in your browser

## Test Credentials

After installation, you can register a new account or use these test credentials:

```
Email: test@example.com
Password: password123
Role: member
```

## First Steps

1. **Register/Login**: Create account or use test credentials
2. **Browse Books**: View available books in the catalog
3. **Issue Books**: Click "Issue" button on any available book
4. **View Transactions**: Check "My Transactions" to see issued books
5. **Renew Books**: Extend due date for active transactions
6. **Return Books**: Return books (fine calculated if overdue)

## Librarian Features

To access librarian features, create an account and have an admin user change your role to "librarian":

1. **User Management**: Manage users and assign roles
2. **Book Management**: Add, edit, delete books
3. **Reports**: 
   - View overdue books
   - Check popular books
   - Generate user history
   - View inventory summary

## API Documentation

### Health Check
```
GET http://localhost:3001/health
```

### Authentication Endpoints
```
POST /api/auth/register
POST /api/auth/login
```

### Other Endpoints
See README.md for complete API documentation

## Troubleshooting

### Backend won't start
- Check if port 3001 is available
- Verify Node.js is installed: `node --version`
- Check `.env` file is configured

### Frontend won't connect to backend
- Ensure backend is running on port 3001
- Check browser console for CORS errors
- Verify `vite.config.js` proxy settings

### Dependencies installation fails
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` folder
- Re-run `npm install`

## Notes

- Data is stored in-memory (resets on server restart)
- For production, replace in-memory DB with MongoDB/PostgreSQL
- JWT tokens expire after 7 days
- Fine calculation: Rs 10/$ per day for overdue books
- Default issue period: 14 days
- Default renewal period: 7 days

## File Structure
```
takehome2/
├── backend/          # Express API server
├── frontend/         # React application
├── README.md         # Main documentation
├── QUICKSTART.md     # This file
├── setup.bat         # Windows setup script
└── setup.sh          # Linux/macOS setup script
```

## Environment Variables

### Backend (.env)
```
PORT=3001
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
LOG_LEVEL=info
```

## Support

For detailed API documentation and architecture information, see README.md
