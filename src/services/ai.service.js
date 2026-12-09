const { GoogleGenAI }=require("@google/genai")
const {z}=require("zod");
const {zodToHJsonSchema}=require("zod-to-json-schema")

//creating instance of genAI
const ai=new GoogleGenAI({
    apiKey:process.env.GOOGLE_GENAI_API_KEY
});

async function callGeminiAI(){
    const response=await ai.models.generateContent({
        model:"gemini-3.5-flash-lite",
        contents:"Hello gemini ! Explain next.js"
    })
    console.log("ai response:",response.text)
}





//for testing the Ai API run this function: callGeminiAI inside server.js
//like this inside server.js:
// const callGeminiAI=require("./src/services/ai.service")
// callGeminiAI()

module.exports=callGeminiAI;