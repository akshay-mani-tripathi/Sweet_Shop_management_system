// AdminPanel.js - Allows admin to manage sweets (CRUD + restock)
import { useEffect, useState } from "react";
import api from "../api/axios";

const CATEGORIES = ["Chocolate", "Candy", "Pastry", "Traditional", "Bakery"];

const AdminPanel = () => {
  // Form state for adding a new sweet
  const [form, setForm] = useState({ name: "", category: "", price: 0, quantity: 0 });
  // State for storing all sweets
  const [sweets, setSweets] = useState([]);
  // State to track restock amounts for each sweet
  const [restockAmount, setRestockAmount] = useState({});

  // Fetch all sweets from API
  const fetchSweets = async () => {
    const res = await api.get("/sweets");
    setSweets(res.data);
  };

  // Add a new sweet via API
  const addSweet = async (e) => {
    e.preventDefault();
    await api.post("/sweets", form);
    setForm({ name: "", category: "", price: 0, quantity: 0 }); // Reset form
    fetchSweets();
  };

  // Delete sweet by ID
  const deleteSweet = async (id) => {
    await api.delete(`/sweets/${id}`);
    fetchSweets();
  };

  // Restock sweet by ID
  const restockSweet = async (id) => {
    const amount = restockAmount[id] || 1; // Default restock 1 if not specified
    await api.post(`/sweets/${id}/restock`, { amount });
    fetchSweets();
  };

  // Fetch sweets on component mount
  useEffect(() => {
    fetchSweets();
  }, []);

  return (
    <div className="admin-panel">
      <h2>Admin Panel</h2>

      {/* Form to add a new sweet */}
      <form className="admin-form" onSubmit={addSweet}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        {/* Dropdown to select category */}
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          required
        >
          <option value="">Select Category</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <label htmlFor="price">Price</label>
        <input
          name="price"
          type="number"
          placeholder="Price"
          min="1"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />

        <label htmlFor="Quantity">Quantity</label>
        <input
          name="Quantity"
          type="number"
          placeholder="Initial Quantity"
          min="0"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          required
        />

        <button>Add Sweet</button>
      </form>

      {/* List of all sweets for admin */}
      <div className="admin-list">
        {sweets.map((s) => (
          <div className="admin-item" key={s._id}>
            <div>
              <strong>{s.name}</strong>
              <div style={{ fontSize: "13px", color: "#777" }}>
                {s.category} | ₹{s.price} | Stock: {s.quantity}
              </div>
            </div>

            <div style={{ display: "flex", gap: "6px" }}>
              {/* Input for restock amount */}
              <input
                type="number"
                min="1"
                placeholder="+Qty"
                style={{ width: "70px" }}
                onChange={(e) =>
                  setRestockAmount({ ...restockAmount, [s._id]: Number(e.target.value) })
                }
              />

              <button onClick={() => restockSweet(s._id)}>Restock</button>

              <button
                style={{ background: "crimson" }}
                onClick={() => deleteSweet(s._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPanel;
