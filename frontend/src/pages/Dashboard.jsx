// Dashboard.js - Displays sweets to users and allows purchase
import { useEffect, useState } from "react";
import api from "../api/axios";
import SweetCard from "../components/SweetCard";
import SearchBar from "../components/SearchBar";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const [sweets, setSweets] = useState([]);
  const { user } = useAuth(); // Check if user is logged in

  // Fetch sweets, optionally filtered by search query
  const fetchSweets = async (query = "") => {
    const res = await api.get(`/sweets${query && `/search?name=${query}`}`);
    setSweets(res.data);
  };

  // Purchase a sweet by ID
  const purchaseSweet = async (id) => {
    await api.post(`/sweets/${id}/purchase`);
    fetchSweets(); // Refresh list after purchase
  };

  // Fetch sweets on component mount
  useEffect(() => {
    fetchSweets();
  }, []);

  return (
    <div className="container">
      {/* Search bar for filtering sweets */}
      <SearchBar onSearch={fetchSweets} />

      <div className="grid">
        {sweets.map((sweet) => (
          <SweetCard
            key={sweet._id}
            sweet={sweet}
            onPurchase={purchaseSweet}
            showPurchase={!!user} // Only show purchase button if user is logged in
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
