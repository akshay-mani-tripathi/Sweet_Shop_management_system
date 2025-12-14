// Register.js - Handles user registration
import { useState } from "react";
import api from "../api/axios"; // Axios instance for API calls
import { useNavigate } from "react-router-dom"; // For programmatic navigation

const Register = () => {
  // State to store form input values
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate(); // Hook to navigate to other pages

  // Function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior

    // Send POST request to backend API to register a new user
    await api.post("/auth/register", form);

    // Redirect user to login page after successful registration
    navigate("/login");
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>Register</h2>

      {/* Name input */}
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />

      {/* Email input */}
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />

      {/* Password input */}
      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
      />

      {/* Submit button */}
      <button>Register</button>
    </form>
  );
};

export default Register;
