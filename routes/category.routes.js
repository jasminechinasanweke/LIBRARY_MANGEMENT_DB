import express from "express";
import {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controller.js";

const router = express.Router();

router.post("/create/category", createCategory);

router.get("/", getAllCategories);

router.get("/:id", getCategoryById);

router.put("/update/:id", updateCategory);

router.delete("/delete/:id", deleteCategory);

export default router;



// | Method | Endpoint                     | Description         |
// | ------ | ---------------------------- | ------------------- |
// | POST   | `/api/categories/create/category`     | Create Category     |
// | GET    | `/api/categories`            | Get All Categories  |
// | GET    | `/api/categories/:id`        | Get Single Category |
// | PUT    | `/api/categories/update/:id` | Update Category     |
// | DELETE | `/api/categories/delete/:id` | Delete Category     |
