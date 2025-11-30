import dotenv from "dotenv";
dotenv.config();

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const model = new ChatGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY,
  model: "gemini-2.0-flash"
});

const res = await model.invoke("Hello Gemini!"); /////This Invoke Method is used to send a prompt to the model and receive a response.//
console.log(res);

const response = await model.batch(["Hello","How Are You?"]); /////This Batch Method is used to send multiple prompts to the model in a single request and receive multiple responses.//
console.log(response);

const Reponse=await model.stream("Write A Poeam On Ai"); /////This Stream Method is used to receive a response from the model in a streaming fashion, allowing for real-time processing of the output.//
for await (const chunk of Reponse) {
    console.log(chunk.content);
}

const Res=await model.streamLog("Write A Short Story On AI"); /////This StreamLog Method is used to receive a response from the model in a streaming fashion, along with log information about the generation process.//
for await (const chunk of Res){
    console.log("StreamLog Response",chunk)
}

