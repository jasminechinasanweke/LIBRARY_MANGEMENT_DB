import express from "express";
import { connectDB} from "./config/db.js";
import dotenv from 'dotenv';
import { env } from "./config/env.js"
import cors from "cors"
import userRoutes from "./routes/user.routes.js";
import authorRoutes from "./routes/author.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import bookRoutes from "./routes/book.routes.js";
import borrowRoutes from "./routes/borrow.routes.js";
import returnRouter from "./routes/returns.routes.js"
dotenv.config();

process.on("uncaughtException", (err) => {
    console.error(`❌ UNCAUGHT EXPECPTION! SHUTTING DOWN...`, err.name, err.message);
    console.error(err.stack)
    process.exit(1);
})

process.on("unhandledRejection", (err) => {
    console.error(`❌ UNHANDLE REJECTION! SHUTTING DOWN...`, err);
    if (typeof gracefulShutdown === "function") {
        gracefulShutdown(err)
    } else {
        process.exit(1)
    }
})




const app = express();

app.use(cors({
    origin: Array.isArray(env.corsOrigins) && env.corsOrigins.length > 0 ? env.corsOrigins : "*",
    credentials: true
}))



const port = env.port;


app.use(express.urlencoded({ extended: true }));
app.use(express.json());



app.use("/api/users", userRoutes);
app.use("/api/authors", authorRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/borrows", borrowRoutes);
app.use("/api/returns", returnRouter);
let server;

(async () => {
    try {
        await connectDB();
        server = app.listen(env.port, () => {
            console.log(`✅ Blog database runing on port ${env.port} [${env.nodeEnv}]`)
        })
    } catch (err) {
        console.error("❌failed to connect ", err.message)
        process.exit(1)
    }
})();


async function gracefulShutdown(signal){
    console.log(`\n Signal: ${signal}. Cleaning up ....`)
    try {
        if (server) {
            await new Promise((resolve) => server.close(resolve));
            console.log("HTTP Serser closed")
        }
        await closeDB();
        console.log("Database connection closed")
        process.exit(signal === "uncaughtException" ? 1 : 0)
    } catch (error) {
        console.error("❌Error  during shutdown", error.message)
        process.exit(1)
    }
}


process.on("SIGINT",()=> gracefulShutdown("SIGINT"))
process.on("SIGTERM",()=> gracefulShutdown("SIGTERM"))