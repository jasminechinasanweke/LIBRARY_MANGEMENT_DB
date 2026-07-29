import dotenv from "dotenv";

dotenv.config();

const required = (key) => {
  const value = process.env[key];

  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }

  return value;
};

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  isProduction: process.env.NODE_ENV === "production",

  port: parseInt(process.env.PORT || "5000", 10),

  mongoURI: required("mongoURI"),

  frontendURI: process.env.FRONTEND_URI || "http://localhost:5173",

  corsOrigins: (process.env.CORS_ORIGINS || "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean),

  jwtAccessSecret: required("JWT_SECRET"),

  cloudinaryApiKey: required("CLOUD_API_KEY"),
  cloudinaryApiKeySecret: required("CLOUD_API_SECRET_KEY"),
  cloudinaryCloudName: required("CLOUD_NAME")
};
