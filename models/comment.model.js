import mongoose from "mongoose";

const commentShema = new mongoose.Schema({
    content: { type: String, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    post:{type: mongoose.Schema.Types.ObjectId, ref: "Post" }
}, { timestamps: true })
 const Comment = mongoose.model("Comment", commentShema);
export default Comment;