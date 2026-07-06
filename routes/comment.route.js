import { protect } from '../middewares/auth.middleware.js';
import express from "express";
import { addComment, deleteComment, getComments } from '../controllers/comment.controllers.js';


const router = express.Router();

router.get("/all/:id", getComments)
router.post("/add/:id", protect, addComment)
router.delete("/delete/:id", protect, deleteComment)


export default router;