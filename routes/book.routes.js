import express from "express";
import {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
} from "../controllers/book.controller.js";
import { upload } from "../middewares/upload.js";
import { protect, authorize } from "../middewares/auth.middleware.js";

const router = express.Router();

router.post(
  "/book/create",
  protect,
  authorize("Admin", "Librarian"),
  upload.single("coverImage"),
  createBook
);
router.get("/", getAllBooks);
router.get("/:id", getBookById);
router.put("/update/:id", updateBook);
router.delete("/delete/:id", deleteBook);

export default router;

// | Method | Endpoint                | Description       |
// | ------ | ----------------------- | ----------------- |
// | POST   | `/api/books/book/create`     | Create a new book |
// | GET    | `/api/books`            | Get all books     |
// | GET    | `/api/books/:id`        | Get one book      |
// | PUT    | `/api/books/update/:id` | Update a book     |
// | DELETE | `/api/books/delete/:id` | Delete a book     |
