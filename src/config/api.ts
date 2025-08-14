// API Configuration
export const API_CONFIG = {
  // Replace with your actual server URL
  BASE_URL: 'https://your-server-url.com/api',
  
  // API Endpoints
  ENDPOINTS: {
    AUTH: {
      REGISTER: '/register',
      LOGIN: '/login',
      PROFILE: '/profile',
    },
    CUSTOMERS: '/customers',
    NOTIFICATIONS: '/notifications',
    PAYMENTS: '/payments',
    RECHARGES: '/recharges',
  },
  
  // Request timeout in milliseconds
  TIMEOUT: 10000,
  
  // Headers
  HEADERS: {
    'Content-Type': 'application/json',
  },
};

// Environment-specific configurations
export const getApiConfig = () => {
  // You can add environment-specific logic here
  // For example, different URLs for development, staging, and production
  
  if (__DEV__) {
    // Development environment
    return {
      ...API_CONFIG,
      BASE_URL: 'http://localhost:3000/api', // Local development
    };
  }
  
  // Production environment
  return API_CONFIG;
};


