import express from "express";
import auth from "../middleware/auth.middleware.js";
import admin from "../middleware/role.middleware.js";
import {
  addSweet,
  getSweets,
  searchSweets,
  updateSweet,
  deleteSweet,
  purchaseSweet,
  restockSweet,
} from "../controllers/sweet.controller.js";

const router = express.Router();

/* ================= PUBLIC ROUTES ================= */
router.get("/", getSweets);
router.get("/search", searchSweets);

/* ================= USER ROUTES ================= */
router.post("/:id/purchase", auth, purchaseSweet);

/* ================= ADMIN ROUTES ================= */
router.post("/", auth, admin, addSweet);
router.put("/:id", auth, admin, updateSweet);
router.delete("/:id", auth, admin, deleteSweet);
router.post("/:id/restock", auth, admin, restockSweet);

export default router;
