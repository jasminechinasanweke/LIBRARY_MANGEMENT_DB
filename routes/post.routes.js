import express from "express";
import { createPost, getAll, deletePost, getSinglePost, updatePost, likePost, dislikePost } from "../controllers/post.controllers.js"
import { protect } from '../middewares/auth.middleware.js';
import { upload } from "../middewares/upload.js";


// import {
//     createTeacher,
//     getAllTeachers,
//     deleteTeacher,
// } from "../controllers/teacher.controller.js";
// import {
//     createCourse,
//     getAllCourses,
//     deleteCourse,
// } from "../controllers/course.controller.js";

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

// // Teacher routes
// router.post("/teachers/create-teacher", createTeacher);
// router.get("/teachers/all", getAllTeachers);
// router.delete("/teachers/delete/:id", deleteTeacher);

// // Course routes
// router.post("/courses/create-course", createCourse);
// router.get("/courses/all", getAllCourses);
// router.delete("/courses/delete/:id", deleteCourse);

export default router;