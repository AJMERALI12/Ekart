import express from 'express';
import 'dotenv/config';
import connectDb from './database/db.js';
import userRoute from './routes/userRoute.js';
import dotenv from "dotenv";
import  cors from 'cors'
dotenv.config();
const app=express();
const PORT=process.env.PORT ||3000;
//middleware
app.use(express.json());
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))

app.use('/api/v1/user',userRoute)

//http://localhost:8000/api/v1/user/register

app.listen(PORT,()=>{
    connectDb();
    console.log(`Server is listening on port ${PORT}`);
})