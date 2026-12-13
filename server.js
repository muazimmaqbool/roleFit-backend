//we will start server here in this file:

// now we can use process.env.(variable name defined in .envfile)
require("dotenv").config();

const app=require("./src/app")
const connectToDB=require("./config/db")

//call AI function for testing purpose
// const callGeminiAI=require("./src/services/ai.service")
// callGeminiAI()
//testing with prompt and data
// const {resume,selfDescription,jobDescription}=require("./src/services/tempData")
// const generateInterviewReport =require("./src/services/ai.service")
// generateInterviewReport({resume,selfDescription,jobDescription})


connectToDB()


const PORT=3000; // or use 5000

//for testing
app.get("/",(req,res)=>{
    res.send("roleFit backend server is live...")
})
//for testing also
app.get("/health",(req,res)=>{
    res.status(200).json({
    success: true,
    message: "Backend is running!"
  });
})


app.listen(PORT,()=>{
    console.log(`Server is running on: http://localhost:${PORT}`)
})

