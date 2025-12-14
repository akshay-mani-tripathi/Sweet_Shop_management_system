// AuthContext.js - Provides global authentication state and functions
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // State for storing current user info
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );
  // State for storing JWT token
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  // Login function stores token & user in localStorage and updates state
  const login = (token, user) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    setToken(token);
    setUser(user);
  };

  // Logout function clears storage and forces full page refresh
  const logout = () => {
    localStorage.clear();
    window.location.replace("/"); // Redirect to home
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to access auth context easily
export const useAuth = () => useContext(AuthContext);
