// Import JSON Web Token library
import jwt from "jsonwebtoken";
// Import the User model
import User from "../models/User.js";

// Function to generate a JWT token for authentication
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,      // Include user ID
      role: user.role,   // Include user role (admin/user)
      name: user.name,   // Include user name
    },
    process.env.JWT_SECRET, // Secret key from environment variables
    { expiresIn: "1d" }     // Token expires in 1 day
  );
};

// Controller for registering a new user
export const register = async (req, res) => {
  // Create a new user using data from request body
  const user = await User.create(req.body);
  // Respond with success message
  res.status(201).json({ message: "User registered" });
};

// Controller for logging in a user
export const login = async (req, res) => {
  const { email, password } = req.body;

  // Find user by email
  const user = await User.findOne({ email });

  // If user doesn't exist or password is incorrect, return error
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // Generate a JWT token
  const token = generateToken(user);

  // Respond with token and user details
  res.json({
    token,
    user: { id: user._id, name: user.name, role: user.role },
  });
};
