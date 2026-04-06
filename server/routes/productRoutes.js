import express from "express";
import {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
  searchProducts,
} from "../controllers/productController.js";

const router = express.Router();

// 🔴 IMPORTANT: Specific routes BEFORE generic :id routes
router.get("/search", searchProducts);
router.get("/search/category", getProductsByCategory);

// Generic routes
router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", addProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
