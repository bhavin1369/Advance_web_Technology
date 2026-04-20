// Example: Client-side API Usage
// These are example JavaScript snippets showing how to use the API

// ============================================
// 1. PRODUCTS - GET ALL WITH FILTERS
// ============================================

// Basic fetch
async function getAllProducts() {
  const response = await fetch('http://localhost:5000/api/products');
  const data = await response.json();
  console.log(data);
}

// With filters
async function getFilteredProducts() {
  const params = new URLSearchParams({
    category: 'Electronics',
    minPrice: 100,
    maxPrice: 1000,
    page: 1,
    limit: 20,
    sortBy: 'price',
    order: 'asc'
  });

  const response = await fetch(`http://localhost:5000/api/products?${params}`);
  const data = await response.json();
  console.log(data);
}

// Using modern async/await with axios (if installed)
// npm install axios
async function getProductsWithAxios() {
  try {
    const { data } = await axios.get('http://localhost:5000/api/products', {
      params: {
        category: 'Electronics',
        minPrice: 100,
        maxPrice: 1000,
        page: 1,
        limit: 20
      }
    });
    console.log(data);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// ============================================
// 2. PRODUCTS - GET SINGLE PRODUCT
// ============================================

async function getProductById(productId) {
  const response = await fetch(`http://localhost:5000/api/products/${productId}`);
  const data = await response.json();
  
  if (data.success) {
    console.log('Product:', data.data);
  } else {
    console.log('Product not found');
  }
}

// ============================================
// 3. PRODUCTS - CREATE NEW PRODUCT
// ============================================

async function createProduct(productData) {
  const response = await fetch('http://localhost:5000/api/products', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name: 'Gaming Laptop',
      description: 'High-performance gaming laptop',
      price: 2499.99,
      category: 'Electronics',
      brand: 'ASUS',
      rating: 4.8,
      stock: 15,
      tags: ['computers', 'gaming'],
      inStock: true,
      specifications: {
        processor: 'Intel i9',
        ram: '32GB',
        storage: '1TB SSD'
      }
    })
  });

  const data = await response.json();
  console.log('Created product:', data.data);
  return data.data;
}

// ============================================
// 4. PRODUCTS - UPDATE PRODUCT
// ============================================

async function updateProduct(productId, updates) {
  const response = await fetch(`http://localhost:5000/api/products/${productId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      price: 2299.99,
      stock: 20
    })
  });

  const data = await response.json();
  console.log('Updated product:', data.data);
}

// ============================================
// 5. PRODUCTS - DELETE PRODUCT
// ============================================

async function deleteProduct(productId) {
  const response = await fetch(`http://localhost:5000/api/products/${productId}`, {
    method: 'DELETE'
  });

  const data = await response.json();
  console.log(data.message);
}

// ============================================
// 6. JOBS - GET ALL WITH FILTERS
// ============================================

async function getAllJobs() {
  const params = new URLSearchParams({
    page: 1,
    limit: 20,
    category: 'IT',
    jobType: 'Full-time',
    experience: 'Senior',
    remote: 'true',
    minSalary: 100000,
    maxSalary: 200000,
    sortBy: 'postedDate',
    order: 'desc'
  });

  const response = await fetch(`http://localhost:5000/api/jobs?${params}`);
  const data = await response.json();
  console.log(data);
}

// ============================================
// 7. JOBS - GET SINGLE JOB
// ============================================

async function getJobById(jobId) {
  const response = await fetch(`http://localhost:5000/api/jobs/${jobId}`);
  const data = await response.json();
  
  if (data.success) {
    console.log('Job:', data.data);
  }
}

// ============================================
// 8. JOBS - CREATE NEW JOB
// ============================================

async function createJob(jobData) {
  const response = await fetch('http://localhost:5000/api/jobs', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      title: 'Senior Node.js Developer',
      description: 'Looking for experienced Node.js developer',
      company: 'Tech Startup',
      location: 'San Francisco, CA',
      jobType: 'Full-time',
      salary: {
        min: 120000,
        max: 180000,
        currency: 'USD'
      },
      experience: 'Senior',
      skills: ['Node.js', 'Express', 'MongoDB', 'AWS'],
      category: 'IT',
      deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
      remote: true,
      active: true
    })
  });

  const data = await response.json();
  console.log('Created job:', data.data);
}

// ============================================
// 9. JOBS - UPDATE JOB
// ============================================

async function updateJob(jobId, updates) {
  const response = await fetch(`http://localhost:5000/api/jobs/${jobId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      applications: 50,
      salary: {
        min: 130000,
        max: 190000,
        currency: 'USD'
      }
    })
  });

  const data = await response.json();
  console.log('Updated job:', data.data);
}

// ============================================
// 10. JOBS - DELETE JOB
// ============================================

async function deleteJob(jobId) {
  const response = await fetch(`http://localhost:5000/api/jobs/${jobId}`, {
    method: 'DELETE'
  });

  const data = await response.json();
  console.log(data.message);
}

// ============================================
// 11. SEARCH - COMBINED SEARCH
// ============================================

async function combinedSearch(query) {
  const params = new URLSearchParams({
    q: query,
    limit: 10,
    type: 'all'  // 'all', 'products', or 'jobs'
  });

  const response = await fetch(`http://localhost:5000/api/search/all?${params}`);
  const data = await response.json();
  
  console.log('Products:', data.results.products);
  console.log('Jobs:', data.results.jobs);
}

// ============================================
// 12. SEARCH - SEARCH PRODUCTS
// ============================================

async function searchProducts(query) {
  const params = new URLSearchParams({
    q: query,
    page: 1,
    limit: 20,
    category: 'Electronics',
    minPrice: 100,
    maxPrice: 2000
  });

  const response = await fetch(`http://localhost:5000/api/search/products?${params}`);
  const data = await response.json();
  
  console.log('Search Results:', data.data);
  console.log('Pagination:', data.pagination);
}

// ============================================
// 13. SEARCH - SEARCH JOBS
// ============================================

async function searchJobs(query) {
  const params = new URLSearchParams({
    q: query,
    page: 1,
    limit: 20,
    location: 'San Francisco',
    experience: 'Senior',
    minSalary: 100000
  });

  const response = await fetch(`http://localhost:5000/api/search/jobs?${params}`);
  const data = await response.json();
  
  console.log('Search Results:', data.data);
  console.log('Pagination:', data.pagination);
}

// ============================================
// 14. SEARCH - GET PRODUCT FILTERS
// ============================================

async function getProductFilters() {
  const response = await fetch('http://localhost:5000/api/search/products/filters/options');
  const data = await response.json();
  
  console.log('Categories:', data.filters.categories);
  console.log('Brands:', data.filters.brands);
  console.log('Tags:', data.filters.tags);
  console.log('Price Range:', data.filters.priceRange);
}

// ============================================
// 15. SEARCH - GET JOB FILTERS
// ============================================

async function getJobFilters() {
  const response = await fetch('http://localhost:5000/api/search/jobs/filters/options');
  const data = await response.json();
  
  console.log('Categories:', data.filters.categories);
  console.log('Locations:', data.filters.locations);
  console.log('Companies:', data.filters.companies);
  console.log('Skills:', data.filters.skills);
  console.log('Job Types:', data.filters.jobTypes);
  console.log('Experience Levels:', data.filters.experiences);
  console.log('Salary Range:', data.filters.salaryRange);
}

// ============================================
// ADVANCED EXAMPLE: Product Filter UI Helper
// ============================================

async function buildProductFilterUI() {
  try {
    // Get all available filters
    const response = await fetch('http://localhost:5000/api/search/products/filters/options');
    const { filters } = await response.json();

    // Create filter options in UI
    const categorySelect = document.getElementById('categoryFilter');
    filters.categories.forEach(category => {
      const option = document.createElement('option');
      option.value = category;
      option.textContent = category;
      categorySelect.appendChild(option);
    });

    // Update product list when filter changes
    categorySelect.addEventListener('change', async (e) => {
      const category = e.target.value;
      const params = new URLSearchParams({ category });
      const response = await fetch(`http://localhost:5000/api/products?${params}`);
      const { data } = await response.json();
      displayProducts(data);
    });

  } catch (error) {
    console.error('Error building filter UI:', error);
  }
}

function displayProducts(products) {
  const container = document.getElementById('productsContainer');
  container.innerHTML = products.map(product => `
    <div class="product-card">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p>Price: $${product.price}</p>
      <p>Brand: ${product.brand}</p>
      <p>Rating: ${product.rating}/5</p>
    </div>
  `).join('');
}

// ============================================
// ADVANCED EXAMPLE: Job Search with Pagination
// ============================================

let currentJobPage = 1;
const jobsPerPage = 10;

async function searchJobsWithPagination(query, page = 1) {
  try {
    const params = new URLSearchParams({
      q: query,
      page: page,
      limit: jobsPerPage
    });

    const response = await fetch(`http://localhost:5000/api/search/jobs?${params}`);
    const { data, pagination } = await response.json();

    displayJobs(data);
    displayPagination(pagination);

  } catch (error) {
    console.error('Error searching jobs:', error);
  }
}

function displayJobs(jobs) {
  const container = document.getElementById('jobsContainer');
  container.innerHTML = jobs.map(job => `
    <div class="job-card">
      <h3>${job.title}</h3>
      <p><strong>Company:</strong> ${job.company}</p>
      <p><strong>Location:</strong> ${job.location}${job.remote ? ' (Remote)' : ''}</p>
      <p><strong>Salary:</strong> $${job.salary.min} - $${job.salary.max}</p>
      <p><strong>Type:</strong> ${job.jobType}</p>
      <p><strong>Skills:</strong> ${job.skills.join(', ')}</p>
    </div>
  `).join('');
}

function displayPagination(pagination) {
  const { page, pages } = pagination;
  const container = document.getElementById('paginationContainer');
  
  let html = '';
  
  // Previous button
  if (page > 1) {
    html += `<button onclick="searchJobsWithPagination(currentQuery, ${page - 1})">Previous</button>`;
  }
  
  // Page numbers
  for (let i = 1; i <= pages; i++) {
    html += `<button ${i === page ? 'disabled' : ''} onclick="searchJobsWithPagination(currentQuery, ${i})">${i}</button>`;
  }
  
  // Next button
  if (page < pages) {
    html += `<button onclick="searchJobsWithPagination(currentQuery, ${page + 1})">Next</button>`;
  }
  
  container.innerHTML = html;
}

// ============================================
// ERROR HANDLING EXAMPLE
// ============================================

async function handleAPIError(promise) {
  try {
    const response = await promise;
    
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data.success && data.error) {
      throw new Error(data.error);
    }
    
    return data;
  } catch (error) {
    console.error('API Error:', error.message);
    return null;
  }
}

// Usage:
const result = await handleAPIError(
  fetch('http://localhost:5000/api/products?invalid=true')
);

// ============================================
// Export functions for use in modules
// ============================================

module.exports = {
  // Products
  getAllProducts,
  getFilteredProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,

  // Jobs
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,

  // Search
  combinedSearch,
  searchProducts,
  searchJobs,
  getProductFilters,
  getJobFilters,

  // UI Helpers
  buildProductFilterUI,
  displayProducts,
  searchJobsWithPagination,
  displayJobs,
  displayPagination,

  // Utilities
  handleAPIError
};
