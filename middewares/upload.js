import multer from "multer"
import{v2 as cloudinary} from "cloudinary"
import { CloudinaryStorage } from "multer-storage-cloudinary"
import dotenv from "dotenv"
import {env} from "../config/env.js"

dotenv.config()

cloudinary.config({
    cloud_name: env.cloudinaryCloudName,
    api_key: env.cloudinaryApiKey,
    api_secret: env.cloudinaryApiKeySecret,
});

const storage = new CloudinaryStorage({
    cloudinary,
    params:{
        folder:"blog_posts",
        allowed_formats: ["jpg", "jpeg", "png", "webp"]
    }
})

export const upload = multer({storage})