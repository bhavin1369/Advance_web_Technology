// Configuration constants
module.exports = {
  // Pagination
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,

  // Product categories
  PRODUCT_CATEGORIES: [
    'Electronics',
    'Accessories',
    'Storage',
    'Peripherals',
    'Software',
    'Furniture',
    'Networking'
  ],

  // Job types
  JOB_TYPES: [
    'Full-time',
    'Part-time',
    'Contract',
    'Temporary',
    'Freelance'
  ],

  // Experience levels
  EXPERIENCE_LEVELS: [
    'Entry',
    'Mid',
    'Senior',
    'Executive'
  ],

  // Response messages
  MESSAGES: {
    SUCCESS: 'Operation successful',
    NOT_FOUND: 'Resource not found',
    CREATED: 'Resource created successfully',
    UPDATED: 'Resource updated successfully',
    DELETED: 'Resource deleted successfully',
    INVALID_INPUT: 'Invalid input provided',
    SEARCH_REQUIRED: 'Search query is required'
  },

  // Sort options
  COMMON_SORT_FIELDS: {
    products: ['price', 'rating', 'stock', 'createdAt'],
    jobs: ['postedDate', 'salary.min', 'salary.max']
  },

  // Salary currency options
  CURRENCIES: [
    'USD',
    'EUR',
    'GBP',
    'CAD',
    'AUD',
    'INR',
    'JPY',
    'CNY'
  ]
};
