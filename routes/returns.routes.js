import express from "express";
import {
  createReturn,
  getAllReturns,
  getReturnById,
  updateReturn,
  deleteReturn,
} from "../controllers/returns.controller.js";

const router = express.Router();

router.post("/create", createReturn);

router.get("/", getAllReturns);

router.get("/:id", getReturnById);

router.put("/update/:id", updateReturn);

router.delete("/delete/:id", deleteReturn);

export default router;




// | Method | Endpoint                  | Description            |
// | ------ | ------------------------- | ---------------------- |
// | POST   | `/api/returns/create`     | Create a return record |
// | GET    | `/api/returns`            | Get all return records |
// | GET    | `/api/returns/:id`        | Get one return record  |
// | PUT    | `/api/returns/update/:id` | Update a return record |
// | DELETE | `/api/returns/delete/:id` | Delete a return record |
