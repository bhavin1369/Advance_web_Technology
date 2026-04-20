# Quick Start Guide

## Prerequisites

- **Node.js** 14+ (https://nodejs.org/)
- **MongoDB** (https://www.mongodb.com/try/download/community or use MongoDB Atlas)
- **npm** or **yarn** package manager

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages:
- express - Web framework
- mongoose - MongoDB ODM
- dotenv - Environment configuration
- cors - Cross-origin resource sharing
- helmet - Security headers
- compression - Gzip compression

### 2. Configure Environment Variables

Create a `.env` file in the root directory (already provided):

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ecommerce_db
JWT_SECRET=your_jwt_secret_key_change_in_production
BCRYPT_ROUNDS=10
```

**For MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce_db?retryWrites=true&w=majority
```

### 3. Start MongoDB

**Option 1: Local MongoDB**
```bash
mongod
```

**Option 2: MongoDB Atlas (Cloud)**
- Create account at https://www.mongodb.com/cloud/atlas
- Create a cluster and get connection string
- Update MONGODB_URI in .env

### 4. Seed Sample Data (Optional)

To populate the database with sample products and jobs:

```bash
node seed.js
```

You should see:
```
Connected to MongoDB
Cleared existing data
✓ Inserted 5 sample products
✓ Inserted 5 sample jobs

Seed data successfully inserted!
```

### 5. Start the Server

**Development Mode (with auto-reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

You should see:
```
MongoDB connected
Server running on port 5000
```

## Testing the API

### Using curl

Open a new terminal and test the API:

```bash
# Health check
curl http://localhost:5000/api/health

# Get all products
curl http://localhost:5000/api/products

# Get all jobs
curl http://localhost:5000/api/jobs

# Search products
curl "http://localhost:5000/api/search/products?q=laptop"

# Search jobs
curl "http://localhost:5000/api/search/jobs?q=developer"

# Get filter options
curl http://localhost:5000/api/search/products/filters/options

curl http://localhost:5000/api/search/jobs/filters/options
```

### Using Postman

1. Download Postman: https://www.postman.com/downloads/
2. Import the collection or create requests:
   - Method: GET
   - URL: `http://localhost:5000/api/products`
   - Click Send

### Using VS Code REST Client Extension

Install "REST Client" extension and create a file `test.http`:

```http
### Health Check
GET http://localhost:5000/api/health

### Get All Products
GET http://localhost:5000/api/products?page=1&limit=10

### Get All Jobs
GET http://localhost:5000/api/jobs?page=1&limit=10

### Search Products
GET http://localhost:5000/api/search/products?q=laptop

### Search Jobs
GET http://localhost:5000/api/search/jobs?q=developer

### Create Product
POST http://localhost:5000/api/products
Content-Type: application/json

{
  "name": "Test Product",
  "description": "A test product",
  "price": 99.99,
  "category": "Electronics",
  "brand": "TestBrand",
  "rating": 4.5,
  "stock": 10,
  "inStock": true,
  "tags": ["test"]
}

### Create Job
POST http://localhost:5000/api/jobs
Content-Type: application/json

{
  "title": "Test Developer",
  "description": "A test job",
  "company": "Test Company",
  "location": "San Francisco",
  "jobType": "Full-time",
  "salary": { "min": 80000, "max": 120000 },
  "experience": "Mid",
  "skills": ["Node.js", "React"],
  "category": "IT",
  "deadline": "2025-12-31T23:59:59Z",
  "remote": true
}
```

Then right-click any request and select "Send Request".

## Project Structure

```
├── server.js                 # Main server file
├── package.json             # Dependencies
├── .env                      # Environment configuration
├── .gitignore               # Git ignore rules
├── README.md                # Project README
├── API_DOCUMENTATION.md     # Detailed API docs
├── seed.js                  # Sample data seeding
│
├── models/                  # Mongoose schemas
│   ├── Product.js          # Product model
│   └── Job.js              # Job model
│
├── routes/                 # API endpoints
│   ├── products.js         # Product routes
│   ├── jobs.js             # Job routes
│   └── search.js           # Search routes
│
├── config/                 # Configuration
│   └── constants.js        # App constants
│
└── utils/                  # Utilities
    └── helpers.js          # Helper functions
```

## Common API Requests

### Get Products with Filters
```bash
# By category
curl "http://localhost:5000/api/products?category=Electronics"

# By price range
curl "http://localhost:5000/api/products?minPrice=100&maxPrice=1000"

# By multiple filters
curl "http://localhost:5000/api/products?category=Electronics&minPrice=100&maxPrice=500&sortBy=price&order=asc"
```

### Get Jobs with Filters
```bash
# By job type
curl "http://localhost:5000/api/jobs?jobType=Full-time"

# By experience level
curl "http://localhost:5000/api/jobs?experience=Senior"

# Remote jobs only
curl "http://localhost:5000/api/jobs?remote=true"

# By salary range
curl "http://localhost:5000/api/jobs?minSalary=100000&maxSalary=200000"

# Complex filter
curl "http://localhost:5000/api/jobs?category=IT&jobType=Full-time&remote=true&minSalary=80000"
```

### Search
```bash
# Combined search
curl "http://localhost:5000/api/search/all?q=developer"

# Product search
curl "http://localhost:5000/api/search/products?q=laptop&minPrice=500"

# Job search
curl "http://localhost:5000/api/search/jobs?q=nodejs&experience=Senior"
```

## Database Operations

### View Collections

Connect to MongoDB:
```bash
mongosh  # for MongoDB 5.0+
# or
mongo    # for older versions
```

Then in the mongo shell:
```javascript
use ecommerce_db
db.products.find()
db.jobs.find()
```

### Clear Data
```javascript
db.products.deleteMany({})
db.jobs.deleteMany({})
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in .env file
- For MongoDB Atlas, ensure IP is whitelisted in network settings

### Port Already in Use
```bash
# Change PORT in .env to 5001 or higher
# Or kill process using port 5000:
lsof -ti:5000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :5000   # Windows
```

### Dependencies not installing
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

## Next Steps

1. **Add Authentication**: Implement JWT authentication for secure endpoints
2. **Add Validation**: Use express-validator for input validation
3. **Add Logging**: Implement Winston or Morgan for request logging
4. **Add Tests**: Write unit and integration tests with Jest
5. **Add Rate Limiting**: Prevent API abuse with express-rate-limit
6. **Add Caching**: Implement Redis caching for frequent queries
7. **Deploy**: Deploy to Heroku, AWS, or DigitalOcean

## Environment Variables Reference

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment (development/production) | development |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/ecommerce_db |
| JWT_SECRET | Secret key for JWT tokens | your_jwt_secret_key_change_in_production |
| BCRYPT_ROUNDS | Rounds for bcrypt hashing | 10 |

## Support & Resources

- Express.js Docs: https://expressjs.com/
- Mongoose Docs: https://mongoosejs.com/
- MongoDB Docs: https://docs.mongodb.com/
- RESTful API Best Practices: https://restfulapi.net/

## License

ISC
