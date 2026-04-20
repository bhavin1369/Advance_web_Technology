# E-Commerce & Job Search Platform API

A Node.js backend API for searching and filtering products and job listings with advanced filtering and pagination capabilities.

## Features

- **Product Search & Filtering**: Search products by name, description, brand with filters for category, price range, rating, and stock status
- **Job Search & Filtering**: Search job listings by title, company, description with filters for location, job type, experience level, salary range, and skills
- **Text Search**: Full-text search across products and jobs with relevance scoring
- **Pagination**: Efficient pagination for large result sets
- **Advanced Filtering**: Multiple filter options including price ranges, salary ranges, and categorical filters
- **RESTful API**: Clean REST API endpoints for all operations

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Security**: Helmet, CORS
- **Validation**: express-validator

## Installation

```bash
# Install dependencies
npm install

# Start development server with auto-reload
npm run dev

# Start production server
npm start
```

## Database Setup

Ensure MongoDB is running on your machine:

```bash
# For local MongoDB
mongod

# Or use MongoDB Atlas connection string in .env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce_db
```

## API Endpoints

### Products

#### Get All Products with Filtering
```
GET /api/products?page=1&limit=20&category=Electronics&minPrice=100&maxPrice=1000&sortBy=price&order=asc
```

Query Parameters:
- `page` - Page number (default: 1)
- `limit` - Results per page (default: 20)
- `category` - Filter by category
- `brand` - Filter by brand
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `rating` - Minimum rating filter
- `inStock` - Filter by stock status (true/false)
- `tags` - Filter by tags (can be array)
- `sortBy` - Sort field (default: createdAt)
- `order` - Sort order: asc or desc (default: desc)

#### Get Product by ID
```
GET /api/products/:id
```

#### Create Product
```
POST /api/products
Content-Type: application/json

{
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 999.99,
  "category": "Electronics",
  "brand": "Dell",
  "rating": 4.5,
  "stock": 50,
  "tags": ["computers", "office"],
  "inStock": true
}
```

#### Update Product
```
PUT /api/products/:id
Content-Type: application/json

{
  "price": 899.99,
  "stock": 45
}
```

#### Delete Product
```
DELETE /api/products/:id
```

### Jobs

#### Get All Jobs with Filtering
```
GET /api/jobs?page=1&limit=20&category=IT&location=New%20York&jobType=Full-time&experience=Mid&minSalary=60000&maxSalary=120000&skills=Node.js,React&remote=true&sortBy=postedDate&order=desc
```

Query Parameters:
- `page` - Page number (default: 1)
- `limit` - Results per page (default: 20)
- `category` - Filter by job category
- `location` - Filter by location (partial match)
- `jobType` - Filter by job type (Full-time, Part-time, Contract, Temporary, Freelance)
- `experience` - Filter by experience level (Entry, Mid, Senior, Executive)
- `remote` - Filter by remote status (true/false)
- `active` - Filter by active status (true/false)
- `minSalary` - Minimum salary filter
- `maxSalary` - Maximum salary filter
- `skills` - Filter by required skills (can be array)
- `sortBy` - Sort field (default: postedDate)
- `order` - Sort order: asc or desc (default: desc)

#### Get Job by ID
```
GET /api/jobs/:id
```

#### Create Job
```
POST /api/jobs
Content-Type: application/json

{
  "title": "Senior Developer",
  "description": "Looking for experienced developer",
  "company": "Tech Company",
  "location": "San Francisco, CA",
  "jobType": "Full-time",
  "salary": {
    "min": 100000,
    "max": 150000,
    "currency": "USD"
  },
  "experience": "Senior",
  "skills": ["Node.js", "React", "MongoDB"],
  "category": "IT",
  "deadline": "2025-12-31T23:59:59Z",
  "remote": true,
  "active": true
}
```

#### Update Job
```
PUT /api/jobs/:id
Content-Type: application/json

{
  "salary": {
    "min": 110000,
    "max": 160000,
    "currency": "USD"
  }
}
```

#### Delete Job
```
DELETE /api/jobs/:id
```

### Search

#### Combined Search (Products & Jobs)
```
GET /api/search/all?q=laptop&limit=10&type=all
```

Query Parameters:
- `q` - Search query (required)
- `limit` - Results per collection (default: 10)
- `type` - Search type: 'all', 'products', 'jobs' (default: all)

#### Search Products
```
GET /api/search/products?q=laptop&page=1&limit=20&category=Electronics&minPrice=500&maxPrice=2000
```

Query Parameters:
- `q` - Search query (required)
- `page` - Page number (default: 1)
- `limit` - Results per page (default: 20)
- `category` - Filter by category
- `minPrice` - Minimum price
- `maxPrice` - Maximum price

#### Search Jobs
```
GET /api/search/jobs?q=developer&page=1&limit=20&location=New%20York&jobType=Full-time&experience=Senior&minSalary=80000&maxSalary=150000
```

Query Parameters:
- `q` - Search query (required)
- `page` - Page number (default: 1)
- `limit` - Results per page (default: 20)
- `location` - Filter by location
- `jobType` - Filter by job type
- `experience` - Filter by experience level
- `minSalary` - Minimum salary
- `maxSalary` - Maximum salary

#### Get Product Filter Options
```
GET /api/search/products/filters/options
```

Returns available categories, brands, tags, and price range for filtering products.

#### Get Job Filter Options
```
GET /api/search/jobs/filters/options
```

Returns available categories, locations, companies, skills, job types, experience levels, and salary range for filtering jobs.

## Example Requests

### Search for Products
```bash
curl "http://localhost:5000/api/search/products?q=laptop&minPrice=500&maxPrice=1500"
```

### Search for Jobs
```bash
curl "http://localhost:5000/api/search/jobs?q=nodejs&location=New%20York&experience=Senior"
```

### Get All Products with Filters
```bash
curl "http://localhost:5000/api/products?category=Electronics&minPrice=100&maxPrice=500&sortBy=price&order=asc"
```

### Get All Jobs with Filters
```bash
curl "http://localhost:5000/api/jobs?jobType=Full-time&remote=true&minSalary=60000&maxSalary=120000"
```

## Response Format

All successful responses return JSON in the following format:

```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "pages": 5
  }
}
```

Error responses:
```json
{
  "error": "Error message"
}
```

## Performance Tips

1. **Indexing**: The API uses MongoDB text indexes for fast search queries
2. **Pagination**: Always use pagination to avoid loading large result sets
3. **Filtering**: Use specific filters to reduce query scope
4. **Caching**: Consider implementing Redis caching for frequently accessed data

## Deployment Considerations

1. Change JWT_SECRET in .env for production
2. Use MongoDB Atlas for production database
3. Enable rate limiting for public APIs
4. Use HTTPS in production
5. Implement authentication for sensitive endpoints
6. Add request logging and monitoring

## License

ISC
