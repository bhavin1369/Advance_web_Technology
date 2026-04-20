const constants = require('../config/constants');

// Validate pagination parameters
const validatePagination = (page, limit) => {
  const pageNum = Math.max(1, parseInt(page) || constants.DEFAULT_PAGE);
  const limitNum = Math.min(
    Math.max(1, parseInt(limit) || constants.DEFAULT_LIMIT),
    constants.MAX_LIMIT
  );
  return { page: pageNum, limit: limitNum };
};

// Validate sort parameters
const validateSorting = (sortBy, order, allowedFields) => {
  const validOrder = ['asc', 'desc'].includes(order) ? order : 'desc';
  const validSortBy = allowedFields.includes(sortBy) ? sortBy : allowedFields[0];
  return { sortBy: validSortBy, order: validOrder };
};

// Build price range filter
const buildPriceFilter = (minPrice, maxPrice) => {
  const filter = {};
  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {};
    if (minPrice !== undefined) {
      filter.price.$gte = parseFloat(minPrice);
    }
    if (maxPrice !== undefined) {
      filter.price.$lte = parseFloat(maxPrice);
    }
  }
  return filter;
};

// Build salary range filter
const buildSalaryFilter = (minSalary, maxSalary) => {
  const filter = {};
  if (minSalary !== undefined || maxSalary !== undefined) {
    if (minSalary !== undefined) {
      filter['salary.min'] = { $gte: parseFloat(minSalary) };
    }
    if (maxSalary !== undefined) {
      filter['salary.max'] = { $lte: parseFloat(maxSalary) };
    }
  }
  return filter;
};

// Format product for response
const formatProduct = (product) => {
  return {
    id: product._id,
    name: product.name,
    description: product.description,
    price: product.price,
    category: product.category,
    brand: product.brand,
    rating: product.rating,
    stock: product.stock,
    tags: product.tags,
    inStock: product.inStock,
    specifications: product.specifications,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt
  };
};

// Format job for response
const formatJob = (job) => {
  return {
    id: job._id,
    title: job.title,
    description: job.description,
    company: job.company,
    location: job.location,
    jobType: job.jobType,
    salary: job.salary,
    experience: job.experience,
    skills: job.skills,
    category: job.category,
    remote: job.remote,
    active: job.active,
    applications: job.applications,
    deadline: job.deadline,
    postedDate: job.postedDate,
    createdAt: job.createdAt,
    updatedAt: job.updatedAt
  };
};

// Build pagination response
const buildPaginationResponse = (page, limit, total) => {
  return {
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
    hasNextPage: page < Math.ceil(total / limit),
    hasPrevPage: page > 1
  };
};

// Handle search query
const handleSearchQuery = (query) => {
  if (!query || typeof query !== 'string' || query.trim() === '') {
    throw new Error('Search query is required');
  }
  return query.trim();
};

// Flatten array or keep single value
const ensureArray = (value) => {
  return Array.isArray(value) ? value : [value];
};

module.exports = {
  validatePagination,
  validateSorting,
  buildPriceFilter,
  buildSalaryFilter,
  formatProduct,
  formatJob,
  buildPaginationResponse,
  handleSearchQuery,
  ensureArray
};
