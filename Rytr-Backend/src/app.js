import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// var corsOptions = {
//     origin: "http://localhost:3400",
//     methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
//     allowedHeaders: ['Content-Type', 'Authorization'],
//     credentials: true,
//     optionsSuccessStatus: 204
//   };
app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json({limit:"10mb"}));
app.use(express.urlencoded({extended:true, limit:"10mb"}));
app.use(express.static("public"));
app.use(cookieParser())

// router imports

import userRouter from './routes/user.route.js';
import articleRouter from './routes/article.route.js';
// router declaration
app.use("/api/v1/users",userRouter)
app.use("/api/v1/articles",articleRouter)
export{app}