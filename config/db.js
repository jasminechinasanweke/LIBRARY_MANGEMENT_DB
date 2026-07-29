import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDB() {
  mongoose.connection.on("connected", () =>
    console.log("✅ Connected to MongoDB")
  );

  mongoose.connection.on("error", (err) =>
    console.error("❌ MongoDB Error:", err.message)
  );

  mongoose.connection.on("disconnected", () =>
    console.log("⚠️ MongoDB Disconnected")
  );

  try {
    await mongoose.connect(env.mongoURI, {
      autoIndex: !env.isProduction,
      maxPoolSize: 50,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    console.log("Database Connected Successfully");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}