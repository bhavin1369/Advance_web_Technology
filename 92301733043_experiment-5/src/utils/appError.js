export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;

    Error.captureStackTrace(this, this.constructor);
  }
}

export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export const queryBuilder = (query, queryStr) => {
  // Create a copy of queryStr
  let queryStrCopy = JSON.parse(JSON.stringify(queryStr));

  // Remove fields that aren't filter operators
  const removeFields = ['page', 'limit', 'sort', 'fields'];
  removeFields.forEach((el) => delete queryStrCopy[el]);

  // Add $ sign to operators
  let queryStrModified = JSON.stringify(queryStrCopy).replace(
    /\b(gte|gt|lte|lt|ne|in|nin)\b/g,
    (match) => `$${match}`
  );

  let finalQuery = query.find(JSON.parse(queryStrModified));

  // Sort
  if (queryStr.sort) {
    const sortBy = queryStr.sort.split(',').join(' ');
    finalQuery = finalQuery.sort(sortBy);
  } else {
    finalQuery = finalQuery.sort('-createdAt');
  }

  // Field selection
  if (queryStr.fields) {
    const fields = queryStr.fields.split(',').join(' ');
    finalQuery = finalQuery.select(fields);
  }

  return finalQuery;
};

export const paginationBuilder = async (query, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  const total = await query.model.countDocuments(query.getFilter());
  const pages = Math.ceil(total / limit);

  const results = await query.skip(skip).limit(limit);

  return {
    success: true,
    page,
    limit,
    pages,
    total,
    results,
  };
};
