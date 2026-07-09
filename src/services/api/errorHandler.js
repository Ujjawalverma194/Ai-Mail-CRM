/**
 * Global Error Handler for API Responses
 * Normalizes Axios errors into a standard format usable by the frontend UI.
 */

export const handleApiError = (error) => {
  // Default error format
  const normalizedError = {
    message: 'An unexpected error occurred. Please try again.',
    code: 'UNKNOWN_ERROR',
    status: 500,
    validationErrors: null,
    isNetworkError: false,
    isCancelled: false,
  };

  // Check if it's an Axios cancellation
  if (error.name === 'CanceledError' || error.code === 'ERR_CANCELED') {
    normalizedError.message = 'Request was cancelled.';
    normalizedError.code = 'REQUEST_CANCELLED';
    normalizedError.isCancelled = true;
    return normalizedError;
  }

  // Check if it's a network error (no response received)
  if (error.request && !error.response) {
    normalizedError.message = 'Network error. Please check your internet connection.';
    normalizedError.code = 'NETWORK_ERROR';
    normalizedError.isNetworkError = true;
    return normalizedError;
  }

  // Handle HTTP status codes
  if (error.response) {
    const { status, data } = error.response;
    normalizedError.status = status;
    
    // If backend provided a specific message, use it
    if (data && data.message) {
      normalizedError.message = data.message;
    }
    
    if (data && data.code) {
      normalizedError.code = data.code;
    }

    switch (status) {
      case 400:
        normalizedError.code = normalizedError.code || 'BAD_REQUEST';
        break;
      case 401:
        normalizedError.message = data?.message || 'Session expired. Please log in again.';
        normalizedError.code = 'UNAUTHORIZED';
        break;
      case 403:
        normalizedError.message = data?.message || 'You do not have permission to perform this action.';
        normalizedError.code = 'FORBIDDEN';
        break;
      case 404:
        normalizedError.message = data?.message || 'The requested resource was not found.';
        normalizedError.code = 'NOT_FOUND';
        break;
      case 422:
        normalizedError.message = data?.message || 'Validation failed. Please check your inputs.';
        normalizedError.code = 'VALIDATION_ERROR';
        // Backend should send validation errors as a map: { fieldName: ['error 1', 'error 2'] }
        normalizedError.validationErrors = data?.errors || null;
        break;
      case 429:
        normalizedError.message = 'Too many requests. Please try again later.';
        normalizedError.code = 'RATE_LIMIT_EXCEEDED';
        break;
      case 500:
        normalizedError.message = 'Internal server error. Our team has been notified.';
        normalizedError.code = 'SERVER_ERROR';
        break;
      case 503:
        normalizedError.message = 'Service temporarily unavailable. Please try again later.';
        normalizedError.code = 'SERVICE_UNAVAILABLE';
        break;
      default:
        normalizedError.message = `Unexpected error (HTTP ${status})`;
    }
  }

  return normalizedError;
};
