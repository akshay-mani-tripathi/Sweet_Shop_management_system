// Import Sweet model
import Sweet from "../models/Sweet.js";

// Controller to add a new sweet to the database
export const addSweet = async (req, res) => {
  const sweet = await Sweet.create(req.body); // Create sweet
  res.status(201).json(sweet);               // Respond with created sweet
};

// Controller to get all sweets
export const getSweets = async (req, res) => {
  const sweets = await Sweet.find(); // Fetch all sweets
  res.json(sweets);                  // Respond with sweets array
};

// Controller to search sweets based on filters
export const searchSweets = async (req, res) => {
  const { name, category, minPrice, maxPrice } = req.query;
  const filter = {};

  // If name is provided, use regex to match partially (case-insensitive)
  if (name) filter.name = new RegExp(name, "i");
  if (category) filter.category = category; // Filter by category
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = minPrice; // Minimum price
    if (maxPrice) filter.price.$lte = maxPrice; // Maximum price
  }

  const sweets = await Sweet.find(filter); // Fetch filtered sweets
  res.json(sweets);                        // Respond with results
};

// Controller to update a sweet by ID
export const updateSweet = async (req, res) => {
  const sweet = await Sweet.findByIdAndUpdate(req.params.id, req.body, {
    new: true, // Return the updated document
  });
  res.json(sweet);
};

// Controller to delete a sweet by ID
export const deleteSweet = async (req, res) => {
  await Sweet.findByIdAndDelete(req.params.id);
  res.json({ message: "Sweet deleted" });
};

// Controller to purchase a sweet (decrease quantity)
export const purchaseSweet = async (req, res) => {
  const sweet = await Sweet.findById(req.params.id);

  // Check if sweet is out of stock
  if (sweet.quantity <= 0) {
    return res.status(400).json({ message: "Out of stock" });
  }

  sweet.quantity -= 1; // Reduce quantity by 1
  await sweet.save();  // Save changes to database
  res.json(sweet);
};

// Controller to restock a sweet (increase quantity)
export const restockSweet = async (req, res) => {
  const sweet = await Sweet.findById(req.params.id);
  sweet.quantity += req.body.amount || 1; // Increase quantity, default 1
  await sweet.save();
  res.json(sweet);
};
