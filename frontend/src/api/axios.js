// Import axios library for HTTP requests
import axios from "axios";

// Create an axios instance with a base URL for all API requests
const api = axios.create({
  baseURL: "http://localhost:5000/api", // Backend API endpoint
});

// Add a request interceptor to include JWT token in headers
api.interceptors.request.use((req) => {
  // Get token from localStorage (saved after login)
  const token = localStorage.getItem("token");

  // If token exists, add it to Authorization header
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  // Return the modified request
  return req;
});

// Export the axios instance for use in other parts of the app
export default api;
