import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { validateProduct, validateId, validateQuery } from "../middleware/validate.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// CREATE
router.post("/", authMiddleware, validateProduct, createProduct);

// GET ALL (with pagination validation)
router.get("/", validateQuery, getProducts);

// GET BY ID
router.get("/:id", validateId, getProductById);

// UPDATE
router.put("/:id", authMiddleware, validateId, validateProduct, updateProduct);

// DELETE
router.delete("/:id", authMiddleware, validateId, deleteProduct);

export default router;