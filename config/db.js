import mongoose from "mongoose";
import { env } from "./env.js"
import dotenv from "dotenv";

dotenv.config();

// export const connectDB = async () => {
//         await mongoose.connect(process.env.STR)
//         .then(()=>console.log("connected to the datebase successfully") )
//         .catch((err) => {
//     console.error("DB connection error:", err.message);
//     process.exit(1);
//   });
// };

export async function connectDB() {
  mongoose.set("strict", true)
  mongoose.connection.on("connected", () => console.log("✅ connected to blog database"))
  mongoose.connection.on("error", (err) => console.error(`❌MongoDB error:`, err.message))
  mongoose.connection.on("disconnected", () => console.warn("🙁 Disconnected from datebase.Attempting to reconnected ......"))

  const options = {
    autoIndex: !env.isProd,
    maxPoolSize: 50,
    serverSelectionTimeoutMS: 5000,
    socketTimeOutMs: 45000,
  }
  try {
    await mongoose.connect(env.mongoUrI, options);
  } catch (err) {
    console.error(`Critical:failed to connect to MongoDB `, err.message);
    process.exit(1);
  }
}

export async function closeDB(){
  try{
await mongoose.connection.close();
console.log("✅ MongoDB connection closed safely");
  }catch(err){
 console.error(` Error during MongoDB shutdown `, err.message);
  }
}
