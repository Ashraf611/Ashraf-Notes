import express from "express";
import notesRouter from "./routes/notesRoutes.js";
import cors from 'cors'
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import ratelimiter from "./middleware/rateLimiter.js";
import path from 'path'


const app = express();
const port = 3000;
dotenv.config();

const __dirname = path.resolve();

// Middleware
if(process.env.NODE_ENV !== "production"){
    app.use(cors({
        origin:"http://localhost:5173"
    }));
}
app.use(express.json());
app.use(ratelimiter);

app.use('/api/notes', notesRouter);

if(process.env.NODE_ENV === 'production'){
//to join frontend with backend
app.use(express.static(path.join(__dirname,"../frontend/dist")));

app.get('/*any', (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});

}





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

