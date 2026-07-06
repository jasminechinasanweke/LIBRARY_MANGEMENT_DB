import express from "express";
import { createPost, getAll, deletePost, getSinglePost, updatePost, likePost, dislikePost } from "../controllers/post.controllers.js"
import { protect } from '../middewares/auth.middleware.js';
import { upload } from "../middewares/upload.js";
const router = express.Router();

// User routes
router.post("/add-post", protect, upload.single("image"), createPost);
router.get("/all", getAll);
router.delete("/delete/:id", protect, deletePost);
router.get("/:id", getSinglePost)
router.put("/update/:id", protect, updatePost)
router.put("/like/:id", protect, likePost)
router.put("/dislike/:id", protect, dislikePost)
// router.delete("/delete/:id", deleteUser);


export default router;