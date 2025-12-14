// Import JWT library
import jwt from "jsonwebtoken";

// Middleware to protect routes (authentication)
const authMiddleware = (req, res, next) => {
  // Extract token from Authorization header
  const token = req.headers.authorization?.split(" ")[1];

  // If no token provided, return unauthorized
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    // Verify token using secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Attach user info to request
    next();             // Proceed to next middleware/controller
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

export default authMiddleware;
