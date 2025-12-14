// Import React Router hooks and link component
import { useNavigate, Link } from "react-router-dom";
// Import custom Auth context to access user info and logout function
import { useAuth } from "../context/AuthContext";

// Navbar component
const Navbar = () => {
  const { user, logout } = useAuth(); // Get user info and logout function from context
  const navigate = useNavigate();     // Hook to programmatically navigate

  return (
    <nav className="navbar">
      {/* BACK BUTTON / LOGO */}
      <h2
        style={{ cursor: "pointer" }} // Make it clickable
        onClick={() => navigate(-1)}   // Navigate to previous page in history
      >
        🍬 Sweet Shop
      </h2>

      <div>
        {user ? ( // If user is logged in
          <>
            <span>{user.name}</span>          {/* Display logged-in user's name */}
            {user.role === "admin" && (       // If user is admin
              <Link to="/admin">Admin</Link> // Show link to admin panel
            )}
            <button onClick={logout}>Logout</button> {/* Logout button */}
          </>
        ) : ( // If no user is logged in
          <>
            <Link to="/login">Login</Link>       {/* Link to login page */}
            <Link to="/register">Register</Link> {/* Link to register page */}
          </>
        )}
      </div>
    </nav>
  );
};

// Export Navbar component
export default Navbar;
