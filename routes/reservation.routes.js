import express from "express";
import {
  createReservation,
  getAllReservations,
  getReservationById,
  updateReservation,
  deleteReservation,
} from "../controllers/reservation.controller.js";

const router = express.Router();

router.post("/create", createReservation);

router.get("/", getAllReservations);

router.get("/:id", getReservationById);

router.put("/update/:id", updateReservation);

router.delete("/delete/:id", deleteReservation);

export default router;


// | Method | Endpoint                       | Description          |
// | ------ | ------------------------------ | -------------------- |
// | POST   | `/api/reservations/create`     | Create a reservation |
// | GET    | `/api/reservations`            | Get all reservations |
// | GET    | `/api/reservations/:id`        | Get one reservation  |
// | PUT    | `/api/reservations/update/:id` | Update a reservation |
// | DELETE | `/api/reservations/delete/:id` | Delete a reservation |
