// Import mongoose to interact with MongoDB
import mongoose from "mongoose";

// Function to connect to MongoDB
const connectDB = async () => {
  try {
    // Connect to MongoDB using the URI from environment variables
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    // Log any connection errors and exit the process
    console.error(error);
    process.exit(1);
  }
};

// Export the connectDB function for use in other files
export default connectDB;
