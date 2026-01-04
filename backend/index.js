import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import ConnectDB from './config/db.js';
dotenv.config();
import authRoutes from './routes/app/auth.routes.js'
import studentRoutes from './routes/admin/student.routes.js'
import userRoutes from './routes/app/user.routes.js'
import path from "path";
const app = express();

app.use(cors())
app.use(express.json());

// routes
app.use("/api/auth",authRoutes); 
app.use("/api/admin",studentRoutes);
app.use("/api/user",userRoutes);

app.use("/upload",express.static("scr/uploads"));


ConnectDB()
const PORT = process.env.PORT;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})