import dotenv from 'dotenv';
dotenv.config();
import { connectDb } from './src/database/db.js';
import cors from "cors"

import express from 'express';
import router from "./src/routes/index.js"
import { StatusCodes } from 'http-status-codes';

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use(cors())
app.get('/',(req,res)=>{
    res.send('Hello World')
})


app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})
connectDb();

app.use("/api/v1",router)

app.use((req,res)=>{
    res.status(StatusCodes.BAD_GATEWAY).json({
        success:false,
        message:"Router not found"
    })
})
