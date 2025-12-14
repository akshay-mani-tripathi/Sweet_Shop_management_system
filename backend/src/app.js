// Import libraries
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import sweetRoutes from "./routes/sweet.routes.js";

// Initialize Express app
const app = express();

// Enable CORS for cross-origin requests
app.use(cors());

// Middleware to parse JSON bodies
app.use(express.json());

// Routes for authentication (register/login)
app.use("/api/auth", authRoutes);
// Routes for sweets CRUD operations
app.use("/api/sweets", sweetRoutes);

// Export app for server.js to use
export default app;
