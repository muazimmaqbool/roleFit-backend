//in this file we will create and config server but we will not call server here we will call server in server.js file
//by config we mean which api you are using and which middleware

const express=require("express");
const cookieParser=require("cookie-parser")
const cors=require("cors")

//this app constant will have access to all express methods
const app=express(); //creating server

//using express.json midlleware
app.use(express.json())
//Note: by default the express server can't read data of req.body by default, so in order to make it read req.body data we are using express.json() middleware

app.use(cookieParser()) 
// middleware used to save token in cookies check auth.controller.js file

app.use(cors({
    origin:["http://localhost:5173","https://role-fit-frontend-omega.vercel.app/"],
    credentials:true, // to get data from cookies
}))
// origin: [
//         "http://localhost:5173",
//         process.env.FRONTEND_URL
//     ],

// Enable CORS for all routes and all origins (*)
// app.use(cors());

/** importing Routes */
const authRouter=require("./routes/auth.routes")
const interviewRouter=require("./routes/interview.routes")


/** using Routes */
app.use("/api/auth",authRouter)
app.use("/api/interview",interviewRouter)


module.exports=app;