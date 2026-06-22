import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import User from "../models/user.model.js";
import {env} from "../config/env.js"


dotenv.config();


export const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1]
    }
   
    if (!token) {
        return res.status(401).json({
            message: "Not autorized,no token provided"
        })
    }
    try {
        const decode = jwt.verify(token, env.jwtAccessSecret);
        const user = await User.findById(decode.id).select("-password")
        console.log(user)
        if (!user) {
            return res.status(401).json({ message: "User not found" })
        }
        if (user.isBlocked) {
            return res.status(403).json({ message: "Account has been blocked by admin" })
        }
        req.user = user;
        next()
    } catch (error) {
        return res.status(401).json({ message: "Not authorized,token failed" })
    }
}

export const authorization = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" })
    }
    if (req.user.role !== "admin") {
        return res.status(403).json({ message: "Access denied:Admin access only" })
    }
}