// import OpenAI from "openai"
import Groq from "groq-sdk"
import dotenv from "dotenv"

dotenv.config(); //without this process.env.OPENAI_API_KEY will be undefined.
const client = new Groq({
    apiKey: process.env.OPENAI_API_KEY
})

const response = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [{
        role: "user",
        content: "What is the capital of India"
    }]
})

console.log("response:::::", response.choices[0].message.content)