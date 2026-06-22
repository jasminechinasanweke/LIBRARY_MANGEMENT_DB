import { blockUser, unblockUser } from '../controllers/Admin.controllers.js';
import { authorization, protect } from '../middewares/auth.middleware.js';
import express from "express";



const router = express.Router();

router.post("/block/:id", protect, authorization, blockUser)
router.post("/:id", protect, unblockUser)
router.post("/:id", protect, deleteComment)


export default router;