import express from "express";
import notesRouter from "./routes/notesRoutes.js";
import cors from 'cors'
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import ratelimiter from "./middleware/rateLimiter.js";

const app = express();
const port = 3000;
dotenv.config();

// Middleware
app.use(express.json());
app.use(cors());
app.use(ratelimiter);

app.use("/api/notes", notesRouter);
const startServer = async () => {
    try {
        await connectDB();
        app.listen(port, () => {
            console.log(`Application is running on port = ${port}`);
        });
    } catch (err) {
        console.error("Failed to connect to the database:", err);
        process.exit(1);
    }
};

startServer(); 

