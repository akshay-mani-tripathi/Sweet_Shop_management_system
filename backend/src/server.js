// Import dotenv to load environment variables
import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

// Start Express server on port 5000
app.listen(5000, () => console.log("Server running on port 5000"));
