import jwt from "jsonwebtoken"; //token
import bcrypt from "bcryptjs";// passwood hashed
import dotenv from "dotenv"
import User from "../models/user.model.js";
import {env} from "../config/env.js"

const generateToken = (id, role) => {
    return jwt.sign({ id, role }, env.jwtAccessSecret, { expiresIn: "7d" })
}

//REGISTER

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const exit = await User.findOne({ email });
        if (exit) {
            return res.status(400).json({ message: "user already exist" })
        }
        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashed
        })
        res.status(201).json({
            success: true,
            data:{
                user:{
                    name:user.name,
                    email:user.email,
                    isBlocked:user.isBlocked
                }
            }
        })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }

}

//LOGIN

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "invalid credentials" })
        }
        if (user.isBlocked) {
            return res.status(403).json({ message: "User accout is blocked please contact the admin" })
        }
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "invalid credentials" })
        }

        user.isOnline = true
        user.lastSeen = new Date();

        await user.save()

        res.json({
            id: user._id,
            name: user.name,
            role: user.role,
            isOnline:user.isOnline,
            token: generateToken(user._id, user.role)
        })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}