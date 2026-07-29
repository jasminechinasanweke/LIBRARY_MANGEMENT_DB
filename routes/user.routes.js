import express from "express";

import {
  register,
  login,
  getUsers,
  getUser,
  updateUser,
  deleteUser,
} from "../controllers/user.controller.js";

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.get("/", getUsers);

router.get("/:id", getUser);

router.put("/update/:id", updateUser);

router.delete("/delete/:id", deleteUser);

export default router;

// | Method | Endpoint                | Description             |
// | ------ | ----------------------- | ----------------------- |
// | POST   | `/api/users/register`   | Register a new user     |
// | POST   | `/api/users/login`      | Login and receive a JWT |
// | GET    | `/api/users`            | Get all users           |
// | GET    | `/api/users/:id`        | Get one user            |
// | PUT    | `/api/users/update/:id` | Update a user           |
// | DELETE | `/api/users/delete/:id` | Delete a user           |
