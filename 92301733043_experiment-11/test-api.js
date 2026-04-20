const http = require('http');

// Configuration
const BASE_URL = 'http://localhost:5000/api';
const COLORS = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

// Helper function to make HTTP requests
function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(BASE_URL + path);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let responseData = '';

      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        try {
          const parsedData = JSON.parse(responseData);
          resolve({
            status: res.statusCode,
            data: parsedData
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            data: responseData
          });
        }
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

// Test runner
async function runTests() {
  console.log(`\n${COLORS.cyan}${COLORS.bright}═══════════════════════════════════════════════════════${COLORS.reset}`);
  console.log(`${COLORS.cyan}${COLORS.bright}  E-Commerce & Job Search Platform API - Test Suite${COLORS.reset}`);
  console.log(`${COLORS.cyan}${COLORS.bright}═══════════════════════════════════════════════════════${COLORS.reset}\n`);

  let testsPassed = 0;
  let testsFailed = 0;

  // Store IDs for use in tests
  let productId, jobId;

  try {
    // Test 1: Health Check
    console.log(`${COLORS.bright}Test 1: Health Check${COLORS.reset}`);
    try {
      const response = await makeRequest('GET', '/health');
      if (response.status === 200) {
        console.log(`${COLORS.green}✓ PASS${COLORS.reset} - API is running\n`);
        testsPassed++;
      } else {
        console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - Unexpected status: ${response.status}\n`);
        testsFailed++;
      }
    } catch (error) {
      console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - ${error.message}\n`);
      testsFailed++;
    }

    // Test 2: Get All Products
    console.log(`${COLORS.bright}Test 2: Get All Products${COLORS.reset}`);
    try {
      const response = await makeRequest('GET', '/products?page=1&limit=5');
      if (response.status === 200 && response.data.success && Array.isArray(response.data.data)) {
        console.log(`${COLORS.green}✓ PASS${COLORS.reset} - Found ${response.data.data.length} products`);
        if (response.data.data.length > 0) {
          productId = response.data.data[0]._id;
          console.log(`  Product ID for next test: ${productId}\n`);
        } else {
          console.log(`  No products in database\n`);
        }
        testsPassed++;
      } else {
        console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - Invalid response\n`);
        testsFailed++;
      }
    } catch (error) {
      console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - ${error.message}\n`);
      testsFailed++;
    }

    // Test 3: Get All Jobs
    console.log(`${COLORS.bright}Test 3: Get All Jobs${COLORS.reset}`);
    try {
      const response = await makeRequest('GET', '/jobs?page=1&limit=5');
      if (response.status === 200 && response.data.success && Array.isArray(response.data.data)) {
        console.log(`${COLORS.green}✓ PASS${COLORS.reset} - Found ${response.data.data.length} jobs`);
        if (response.data.data.length > 0) {
          jobId = response.data.data[0]._id;
          console.log(`  Job ID for next test: ${jobId}\n`);
        } else {
          console.log(`  No jobs in database\n`);
        }
        testsPassed++;
      } else {
        console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - Invalid response\n`);
        testsFailed++;
      }
    } catch (error) {
      console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - ${error.message}\n`);
      testsFailed++;
    }

    // Test 4: Get Product by ID
    if (productId) {
      console.log(`${COLORS.bright}Test 4: Get Product by ID${COLORS.reset}`);
      try {
        const response = await makeRequest('GET', `/products/${productId}`);
        if (response.status === 200 && response.data.success && response.data.data._id === productId) {
          console.log(`${COLORS.green}✓ PASS${COLORS.reset} - Retrieved product: ${response.data.data.name}\n`);
          testsPassed++;
        } else {
          console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - Invalid response\n`);
          testsFailed++;
        }
      } catch (error) {
        console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - ${error.message}\n`);
        testsFailed++;
      }
    }

    // Test 5: Get Job by ID
    if (jobId) {
      console.log(`${COLORS.bright}Test 5: Get Job by ID${COLORS.reset}`);
      try {
        const response = await makeRequest('GET', `/jobs/${jobId}`);
        if (response.status === 200 && response.data.success && response.data.data._id === jobId) {
          console.log(`${COLORS.green}✓ PASS${COLORS.reset} - Retrieved job: ${response.data.data.title}\n`);
          testsPassed++;
        } else {
          console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - Invalid response\n`);
          testsFailed++;
        }
      } catch (error) {
        console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - ${error.message}\n`);
        testsFailed++;
      }
    }

    // Test 6: Search Products
    console.log(`${COLORS.bright}Test 6: Search Products${COLORS.reset}`);
    try {
      const response = await makeRequest('GET', '/search/products?q=laptop&limit=5');
      if (response.status === 200 && response.data.success) {
        console.log(`${COLORS.green}✓ PASS${COLORS.reset} - Found ${response.data.data.length} matching products\n`);
        testsPassed++;
      } else {
        console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - Invalid response\n`);
        testsFailed++;
      }
    } catch (error) {
      console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - ${error.message}\n`);
      testsFailed++;
    }

    // Test 7: Search Jobs
    console.log(`${COLORS.bright}Test 7: Search Jobs${COLORS.reset}`);
    try {
      const response = await makeRequest('GET', '/search/jobs?q=developer&limit=5');
      if (response.status === 200 && response.data.success) {
        console.log(`${COLORS.green}✓ PASS${COLORS.reset} - Found ${response.data.data.length} matching jobs\n`);
        testsPassed++;
      } else {
        console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - Invalid response\n`);
        testsFailed++;
      }
    } catch (error) {
      console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - ${error.message}\n`);
      testsFailed++;
    }

    // Test 8: Combined Search
    console.log(`${COLORS.bright}Test 8: Combined Search${COLORS.reset}`);
    try {
      const response = await makeRequest('GET', '/search/all?q=test&limit=5');
      if (response.status === 200 && response.data.success) {
        console.log(`${COLORS.green}✓ PASS${COLORS.reset} - Combined search returned results\n`);
        testsPassed++;
      } else {
        console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - Invalid response\n`);
        testsFailed++;
      }
    } catch (error) {
      console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - ${error.message}\n`);
      testsFailed++;
    }

    // Test 9: Get Product Filters
    console.log(`${COLORS.bright}Test 9: Get Product Filter Options${COLORS.reset}`);
    try {
      const response = await makeRequest('GET', '/search/products/filters/options');
      if (response.status === 200 && response.data.success && response.data.filters) {
        const { categories, brands } = response.data.filters;
        console.log(`${COLORS.green}✓ PASS${COLORS.reset} - Filter options retrieved`);
        console.log(`  Categories: ${categories.join(', ')}`);
        console.log(`  Brands: ${brands.join(', ')}\n`);
        testsPassed++;
      } else {
        console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - Invalid response\n`);
        testsFailed++;
      }
    } catch (error) {
      console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - ${error.message}\n`);
      testsFailed++;
    }

    // Test 10: Get Job Filters
    console.log(`${COLORS.bright}Test 10: Get Job Filter Options${COLORS.reset}`);
    try {
      const response = await makeRequest('GET', '/search/jobs/filters/options');
      if (response.status === 200 && response.data.success && response.data.filters) {
        const { categories, jobTypes, experiences } = response.data.filters;
        console.log(`${COLORS.green}✓ PASS${COLORS.reset} - Filter options retrieved`);
        console.log(`  Categories: ${categories.join(', ')}`);
        console.log(`  Job Types: ${jobTypes.join(', ')}`);
        console.log(`  Experiences: ${experiences.join(', ')}\n`);
        testsPassed++;
      } else {
        console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - Invalid response\n`);
        testsFailed++;
      }
    } catch (error) {
      console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - ${error.message}\n`);
      testsFailed++;
    }

    // Test 11: Create Product
    console.log(`${COLORS.bright}Test 11: Create Product${COLORS.reset}`);
    let newProductId;
    try {
      const newProduct = {
        name: 'Test Product ' + Date.now(),
        description: 'This is a test product',
        price: 99.99,
        category: 'Electronics',
        brand: 'TestBrand',
        rating: 4.0,
        stock: 10,
        tags: ['test'],
        inStock: true
      };

      const response = await makeRequest('POST', '/products', newProduct);
      if (response.status === 201 && response.data.success) {
        newProductId = response.data.data._id;
        console.log(`${COLORS.green}✓ PASS${COLORS.reset} - Product created: ${response.data.data.name}`);
        console.log(`  ID: ${newProductId}\n`);
        testsPassed++;
      } else {
        console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - Invalid response\n`);
        testsFailed++;
      }
    } catch (error) {
      console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - ${error.message}\n`);
      testsFailed++;
    }

    // Test 12: Update Product
    if (newProductId) {
      console.log(`${COLORS.bright}Test 12: Update Product${COLORS.reset}`);
      try {
        const updateData = {
          price: 89.99,
          stock: 15
        };

        const response = await makeRequest('PUT', `/products/${newProductId}`, updateData);
        if (response.status === 200 && response.data.success) {
          console.log(`${COLORS.green}✓ PASS${COLORS.reset} - Product updated`);
          console.log(`  New price: $${response.data.data.price}`);
          console.log(`  New stock: ${response.data.data.stock}\n`);
          testsPassed++;
        } else {
          console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - Invalid response\n`);
          testsFailed++;
        }
      } catch (error) {
        console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - ${error.message}\n`);
        testsFailed++;
      }
    }

    // Test 13: Delete Product
    if (newProductId) {
      console.log(`${COLORS.bright}Test 13: Delete Product${COLORS.reset}`);
      try {
        const response = await makeRequest('DELETE', `/products/${newProductId}`);
        if (response.status === 200 && response.data.success) {
          console.log(`${COLORS.green}✓ PASS${COLORS.reset} - Product deleted successfully\n`);
          testsPassed++;
        } else {
          console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - Invalid response\n`);
          testsFailed++;
        }
      } catch (error) {
        console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - ${error.message}\n`);
        testsFailed++;
      }
    }

    // Test 14: Filter Products by Category
    console.log(`${COLORS.bright}Test 14: Filter Products by Category${COLORS.reset}`);
    try {
      const response = await makeRequest('GET', '/products?category=Electronics&limit=5');
      if (response.status === 200 && response.data.success) {
        console.log(`${COLORS.green}✓ PASS${COLORS.reset} - Found ${response.data.data.length} products in Electronics\n`);
        testsPassed++;
      } else {
        console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - Invalid response\n`);
        testsFailed++;
      }
    } catch (error) {
      console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - ${error.message}\n`);
      testsFailed++;
    }

    // Test 15: Filter Jobs by Job Type
    console.log(`${COLORS.bright}Test 15: Filter Jobs by Job Type${COLORS.reset}`);
    try {
      const response = await makeRequest('GET', '/jobs?jobType=Full-time&limit=5');
      if (response.status === 200 && response.data.success) {
        console.log(`${COLORS.green}✓ PASS${COLORS.reset} - Found ${response.data.data.length} full-time jobs\n`);
        testsPassed++;
      } else {
        console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - Invalid response\n`);
        testsFailed++;
      }
    } catch (error) {
      console.log(`${COLORS.red}✗ FAIL${COLORS.reset} - ${error.message}\n`);
      testsFailed++;
    }

  } catch (error) {
    console.error(`${COLORS.red}Unexpected error: ${error.message}${COLORS.reset}`);
  }

  // Print summary
  console.log(`${COLORS.cyan}${COLORS.bright}═══════════════════════════════════════════════════════${COLORS.reset}`);
  console.log(`${COLORS.bright}Test Summary:${COLORS.reset}`);
  console.log(`${COLORS.green}✓ Passed: ${testsPassed}${COLORS.reset}`);
  console.log(`${COLORS.red}✗ Failed: ${testsFailed}${COLORS.reset}`);
  console.log(`Total:  ${testsPassed + testsFailed}`);
  console.log(`${COLORS.cyan}${COLORS.bright}═══════════════════════════════════════════════════════${COLORS.reset}\n`);

  process.exit(testsFailed > 0 ? 1 : 0);
}

// Run tests
runTests().catch((error) => {
  console.error(`${COLORS.red}Test suite error: ${error.message}${COLORS.reset}`);
  process.exit(1);
});
