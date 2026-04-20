# API Documentation - E-Commerce & Job Search Platform

## Base URL
```
http://localhost:5000/api
```

## Authentication
Currently, the API is public. In production, implement JWT authentication.

## Common Query Parameters

### Pagination
- `page` (integer, default: 1) - Page number for paginated results
- `limit` (integer, default: 20) - Number of items per page

### Sorting
- `sortBy` (string) - Field to sort by (default: createdAt or postedDate)
- `order` (string: asc|desc, default: desc) - Sort order

## API Endpoints Overview

### Health Check
```
GET /health
```
Returns: `{ status: "API is running", timestamp: "..." }`

---

## PRODUCTS API

### 1. Get All Products with Filters

**Request:**
```bash
GET /products?page=1&limit=20&category=Electronics&minPrice=100&maxPrice=1000&sortBy=price&order=asc
```

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | integer | 1 | Page number |
| limit | integer | 20 | Items per page |
| category | string | - | Filter by category |
| brand | string | - | Filter by brand |
| minPrice | number | - | Minimum price |
| maxPrice | number | - | Maximum price |
| rating | number | - | Minimum rating |
| inStock | boolean | - | Filter by stock status |
| tags | string/array | - | Filter by tags |
| sortBy | string | createdAt | Sort field |
| order | string | desc | asc or desc |

**Example Request:**
```bash
curl -X GET "http://localhost:5000/api/products?category=Electronics&minPrice=100&maxPrice=1000&page=1&limit=10"
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Gaming Laptop",
      "description": "High-performance gaming laptop",
      "price": 2499.99,
      "category": "Electronics",
      "brand": "ASUS",
      "rating": 4.8,
      "stock": 15,
      "tags": ["computers", "gaming"],
      "inStock": true,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "pages": 5
  }
}
```

### 2. Get Product by ID

**Request:**
```bash
GET /products/:id
```

**Example Request:**
```bash
curl -X GET "http://localhost:5000/api/products/507f1f77bcf86cd799439011"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Gaming Laptop",
    "description": "High-performance gaming laptop with RTX 3090",
    "price": 2499.99,
    "category": "Electronics",
    "brand": "ASUS",
    "rating": 4.8,
    "stock": 15,
    "tags": ["computers", "gaming"],
    "inStock": true
  }
}
```

### 3. Create Product

**Request:**
```bash
POST /products
Content-Type: application/json

{
  "name": "Laptop Pro",
  "description": "Professional laptop for developers",
  "price": 1999.99,
  "category": "Electronics",
  "brand": "Dell",
  "rating": 4.5,
  "stock": 20,
  "tags": ["laptops", "professional"],
  "inStock": true,
  "specifications": {
    "processor": "Intel i9",
    "ram": "16GB",
    "storage": "512GB SSD"
  }
}
```

**Example Request:**
```bash
curl -X POST "http://localhost:5000/api/products" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop Pro",
    "description": "Professional laptop",
    "price": 1999.99,
    "category": "Electronics",
    "brand": "Dell",
    "rating": 4.5,
    "stock": 20,
    "tags": ["laptops"],
    "inStock": true
  }'
```

### 4. Update Product

**Request:**
```bash
PUT /products/:id
Content-Type: application/json

{
  "price": 1899.99,
  "stock": 25
}
```

**Example Request:**
```bash
curl -X PUT "http://localhost:5000/api/products/507f1f77bcf86cd799439011" \
  -H "Content-Type: application/json" \
  -d '{"price": 1899.99}'
```

### 5. Delete Product

**Request:**
```bash
DELETE /products/:id
```

**Example Request:**
```bash
curl -X DELETE "http://localhost:5000/api/products/507f1f77bcf86cd799439011"
```

---

## JOBS API

### 1. Get All Jobs with Filters

**Request:**
```bash
GET /jobs?page=1&limit=20&category=IT&location=San%20Francisco&jobType=Full-time&experience=Senior&minSalary=100000&maxSalary=200000&remote=true
```

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | integer | 1 | Page number |
| limit | integer | 20 | Items per page |
| category | string | - | Job category |
| location | string | - | Job location |
| jobType | string | - | Full-time, Part-time, Contract, etc |
| experience | string | - | Entry, Mid, Senior, Executive |
| remote | boolean | - | Remote job |
| active | boolean | - | Active listing |
| minSalary | number | - | Minimum salary |
| maxSalary | number | - | Maximum salary |
| skills | string/array | - | Required skills |
| sortBy | string | postedDate | Sort field |
| order | string | desc | asc or desc |

**Example Request:**
```bash
curl -X GET "http://localhost:5000/api/jobs?category=IT&jobType=Full-time&experience=Senior&minSalary=100000&maxSalary=200000"
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Senior Node.js Developer",
      "description": "Experienced developer needed",
      "company": "Tech Startup",
      "location": "San Francisco, CA",
      "jobType": "Full-time",
      "salary": {
        "min": 120000,
        "max": 180000,
        "currency": "USD"
      },
      "experience": "Senior",
      "skills": ["Node.js", "React", "MongoDB"],
      "category": "IT",
      "remote": true,
      "active": true,
      "applications": 25
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
```

### 2. Get Job by ID

**Request:**
```bash
GET /jobs/:id
```

### 3. Create Job

**Request:**
```bash
POST /jobs
Content-Type: application/json

{
  "title": "React Developer",
  "description": "Looking for React developer",
  "company": "Tech Company",
  "location": "New York, NY",
  "jobType": "Full-time",
  "salary": {
    "min": 90000,
    "max": 130000,
    "currency": "USD"
  },
  "experience": "Mid",
  "skills": ["React", "JavaScript", "CSS"],
  "category": "IT",
  "deadline": "2025-12-31T23:59:59Z",
  "remote": true,
  "active": true
}
```

### 4. Update Job

**Request:**
```bash
PUT /jobs/:id
Content-Type: application/json

{
  "applications": 30,
  "active": false
}
```

### 5. Delete Job

**Request:**
```bash
DELETE /jobs/:id
```

---

## SEARCH API

### 1. Combined Search (Products & Jobs)

**Request:**
```bash
GET /search/all?q=laptop&limit=10&type=all
```

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| q | string | - | Search query (required) |
| limit | integer | 10 | Results per collection |
| type | string | all | all, products, or jobs |

**Example Request:**
```bash
curl -X GET "http://localhost:5000/api/search/all?q=developer&type=jobs&limit=5"
```

**Response:**
```json
{
  "success": true,
  "query": "developer",
  "results": {
    "products": [...],
    "jobs": [...]
  }
}
```

### 2. Search Products

**Request:**
```bash
GET /search/products?q=laptop&page=1&limit=20&category=Electronics&minPrice=500&maxPrice=2000
```

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| q | string | Search query (required) |
| page | integer | Page number (default: 1) |
| limit | integer | Results per page (default: 20) |
| category | string | Filter by category |
| minPrice | number | Minimum price |
| maxPrice | number | Maximum price |

**Example Request:**
```bash
curl -X GET "http://localhost:5000/api/search/products?q=laptop&minPrice=500&maxPrice=2000"
```

### 3. Search Jobs

**Request:**
```bash
GET /search/jobs?q=developer&page=1&limit=20&location=San%20Francisco&jobType=Full-time&experience=Senior&minSalary=100000
```

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| q | string | Search query (required) |
| page | integer | Page number (default: 1) |
| limit | integer | Results per page (default: 20) |
| location | string | Filter by location |
| jobType | string | Filter by job type |
| experience | string | Filter by experience level |
| minSalary | number | Minimum salary |
| maxSalary | number | Maximum salary |

**Example Request:**
```bash
curl -X GET "http://localhost:5000/api/search/jobs?q=nodejs&experience=Senior&remote=true"
```

### 4. Get Product Filter Options

**Request:**
```bash
GET /search/products/filters/options
```

**Response:**
```json
{
  "success": true,
  "filters": {
    "categories": ["Electronics", "Accessories", "Storage"],
    "brands": ["ASUS", "Logitech", "Corsair", "LG", "Samsung"],
    "tags": ["computers", "gaming", "laptops", "wireless", "keyboard"],
    "priceRange": {
      "minPrice": 49.99,
      "maxPrice": 2499.99
    }
  }
}
```

### 5. Get Job Filter Options

**Request:**
```bash
GET /search/jobs/filters/options
```

**Response:**
```json
{
  "success": true,
  "filters": {
    "categories": ["IT", "Management", "Sales"],
    "locations": ["San Francisco, CA", "New York, NY", "Remote"],
    "companies": ["Tech Startup Inc", "Digital Solutions LLC"],
    "skills": ["Node.js", "React", "Docker", "Python"],
    "jobTypes": ["Full-time", "Part-time", "Contract", "Temporary", "Freelance"],
    "experiences": ["Entry", "Mid", "Senior", "Executive"],
    "salaryRange": {
      "minSalary": 60000,
      "maxSalary": 180000
    }
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Search query is required"
}
```

### 404 Not Found
```json
{
  "error": "Product not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error message"
}
```

---

## Batch Requests Examples

### Find Multiple Products by Category
```bash
curl -X GET "http://localhost:5000/api/products?category=Electronics&limit=50"
```

### Search Multiple Job Types
```bash
curl -X GET "http://localhost:5000/api/jobs?jobType=Full-time&remote=true&limit=30"
```

### Complex Product Search with Multiple Filters
```bash
curl -X GET "http://localhost:5000/api/search/products?q=laptop&category=Electronics&minPrice=1000&maxPrice=3000&sortBy=rating&order=desc"
```

### Complex Job Search with Multiple Filters
```bash
curl -X GET "http://localhost:5000/api/search/jobs?q=software%20engineer&experience=Senior&minSalary=120000&remote=true&location=SF"
```

---

## Performance Tips

1. **Use pagination** to avoid loading large datasets
2. **Combine filters** to narrow search results
3. **Use specific search terms** for better text search results
4. **Sort strategically** to get relevant results first
5. **Cache results** on client-side for frequently accessed data

---

## Rate Limiting
Currently not implemented. Add in production using express-rate-limit middleware.

## CORS
Currently enabled for all origins. Restrict to specific domains in production.
