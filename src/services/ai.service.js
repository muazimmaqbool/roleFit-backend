import { GoogleGenAI } from "@google/genai";

//creating instance of genAI
const ai=new GoogleGenAI({
    apiKey:process.env.GOOGLE_GENAI_API_KEY
});
