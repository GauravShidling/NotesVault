// Success response helper
const successResponse = (res, statusCode, message, data = null) => {
  const response = {
    success: true,
    message
  };
  
  if (data) {
    response.data = data;
  }
  
  return res.status(statusCode).json(response);
};

// Error response helper
const errorResponse = (res, statusCode, message, error = null) => {
  const response = {
    success: false,
    message
  };
  
  if (error) {
    response.error = error;
  }
  
  return res.status(statusCode).json(response);
};

// Pagination helper
const paginate = (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  return { skip, limit };
};

// Sort helper
const sortBy = (sortField = 'createdAt', sortOrder = 'desc') => {
  const sort = {};
  sort[sortField] = sortOrder === 'desc' ? -1 : 1;
  return sort;
};

module.exports = {
  successResponse,
  errorResponse,
  paginate,
  sortBy
};
