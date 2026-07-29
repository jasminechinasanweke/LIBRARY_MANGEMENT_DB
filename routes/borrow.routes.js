import express from "express";
import {
  createBorrow,
  getAllBorrows,
  getBorrowById,
  updateBorrow,
  deleteBorrow,
} from "../controllers/borrow.controller.js";

const router = express.Router();

router.post("/create", createBorrow);
router.get("/", getAllBorrows);
router.get("/:id", getBorrowById);
router.put("/update/:id", updateBorrow);
router.delete("/delete/:id", deleteBorrow);

export default router;


// | Method | Endpoint                  | Description            |
// | ------ | ------------------------- | ---------------------- |
// | POST   | `/api/borrows/create`     | Create a borrow record |
// | GET    | `/api/borrows`            | Get all borrow records |
// | GET    | `/api/borrows/:id`        | Get one borrow record  |
// | PUT    | `/api/borrows/update/:id` | Update a borrow record |
// | DELETE | `/api/borrows/delete/:id` | Delete a borrow record |
