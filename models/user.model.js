import mongoose from "mongoose";

const userShema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email:{type:String, required:true, unqiue:true},
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    isBlocked: { type: Boolean, default: false },
    isOnline: { type: Boolean, default: false },
    lastSeen:{type:Date,default:null}
}, { timestamps: true })

 const User = mongoose.model("User", userShema);
 export default User;
