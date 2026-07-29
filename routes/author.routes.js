import express from "express";
import {
  createAuthor,
  getAllAuthors,
  getAuthorById,
  updateAuthor,
  deleteAuthor,
} from "../controllers/author.controller.js";

const router = express.Router();

router.post("/create/author", createAuthor);
router.get("/", getAllAuthors);
router.get("/:id", getAuthorById);
router.put("/update/:id", updateAuthor);
router.delete("/delete/:id", deleteAuthor);

export default router;


// | Method | Endpoint                  | Description         |
// | ------ | ------------------------- | ------------------- |
// | POST   | `/api/authors/create/author`     | Create a new author |
// | GET    | `/api/authors`            | Get all authors     |
// | GET    | `/api/authors/:id`        | Get one author      |
// | PUT    | `/api/authors/update/:id` | Update an author    |
// | DELETE | `/api/authors/delete/:id` | Delete an author    |
