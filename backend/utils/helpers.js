/**
 * Wraps an async route handler to catch errors and pass to Express error middleware.
 * @param {Function} fn - Async controller function
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

/**
 * Sends a standardized success response.
 */
const sendSuccess = (res, data = {}, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({ success: true, message, data });
};

/**
 * Sends a standardized error response.
 */
const sendError = (res, message = 'An error occurred', statusCode = 500) => {
  return res.status(statusCode).json({ success: false, message });
};

/**
 * Validates that required fields exist in an object.
 * @returns {string[]} Array of missing field names
 */
const getMissingFields = (body, requiredFields) => {
  return requiredFields.filter((field) => body[field] === undefined || body[field] === null || body[field] === '');
};

module.exports = { asyncHandler, sendSuccess, sendError, getMissingFields };
