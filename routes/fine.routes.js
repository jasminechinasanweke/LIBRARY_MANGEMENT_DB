import express from "express";
import {
  createFine,
  getAllFines,
  getFineById,
  updateFine,
  deleteFine,
} from "../controllers/fine.controller.js";

const router = express.Router();

router.post("/create", createFine);

router.get("/", getAllFines);

router.get("/:id", getFineById);

router.put("/update/:id", updateFine);

router.delete("/delete/:id", deleteFine);

export default router;

// | Method | Endpoint                | Description     |
// | ------ | ----------------------- | --------------- |
// | POST   | `/api/fines/create`     | Create Fine     |
// | GET    | `/api/fines`            | Get All Fines   |
// | GET    | `/api/fines/:id`        | Get Single Fine |
// | PUT    | `/api/fines/update/:id` | Update Fine     |
// | DELETE | `/api/fines/delete/:id` | Delete Fine     |
