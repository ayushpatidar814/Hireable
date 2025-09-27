import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './db/mongoDb.js';

dotenv.config();

connectDB();
const app = express();
const port = process.env.PORT || 4000;

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(express.static("public"))

//importing routes
import userRouter from './routes/user.routes.js'
import jobRouter from './routes/job.routes.js'
import applicationRouter from './routes/application.routes.js'

//declaring routes
app.use('/api/v1/users', userRouter)
app.use('/api/v1/jobs', jobRouter)
app.use('/api/v1/applications', applicationRouter)

app.get("/", (req, res) => {
  res.send("Server is running");
})

app.listen(port, () => {
    console.log(`http://localhost:${port}`);
})