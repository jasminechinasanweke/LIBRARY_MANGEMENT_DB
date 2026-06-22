import dotenv from "dotenv"
dotenv.config()

const required = (key, fallback = undefined) => {
    const value = process.env[key] ?? fallback;
    if (value === undefined) {
        throw new Error(`missing required enviromental variable:${key}`);
    }
    return value;
}
export const env = {
    nodeEnv: process.env.NODE_ENV || "development",
    isProduction: process.env.NODE_ENV || "production",
    port: parseInt(process.env.PORT || "5000", 10),

    mongoUrI: required("MONGO_URI"),
    frontendURI: process.env.frontendURI || "http://localhost:5173",

    coresOringins: (process.env.CORS_ORIGINS || "")
        .split(",")
        .map((o) => o.trim())
        .filter(Boolean),

    jwtAccessSecret: required("JWT_SECRET"),
    cloudinaryApiKey: required("CLOUD_API_KEY"),
    cloudinaryApiKeySecret: required("CLOUD_API_SECRET_KEY"),
    cloudinaryclouldName: required("CLOUD_NAME")


}
