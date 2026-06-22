import { protect } from '../middewares/auth.middleware.js';
import express from "express";
import { addComment, deleteComment, getComments } from '../controllers/comment.controllers.js';


const router = express.Router();

router.get("/:id", getComments)
router.post("/:id", protect, addComment)
router.delete("/:id", protect, deleteComment)


export default router;