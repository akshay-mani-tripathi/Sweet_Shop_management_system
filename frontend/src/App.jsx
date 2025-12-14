// App.js - Main application routing setup
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components"; // Top navigation bar
import { Login, Register, Dashboard, AdminPanel } from "./pages"; // Pages of the app

const App = () => (
  <BrowserRouter>
    {/* Navbar is displayed on all pages */}
    <Navbar />

    {/* Define routes for the application */}
    <Routes>
      {/* Dashboard: Homepage displaying sweets */}
      <Route path="/" element={<Dashboard />} />

      {/* Login page */}
      <Route path="/login" element={<Login />} />

      {/* Registration page */}
      <Route path="/register" element={<Register />} />

      {/* Admin panel, accessible to admins */}
      <Route path="/admin" element={<AdminPanel />} />
    </Routes>
  </BrowserRouter>
);

export default App;
