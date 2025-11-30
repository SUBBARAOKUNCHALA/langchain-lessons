import express from "express";
import dotenv from "dotenv";
dotenv.config();
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import {ChatPromptTemplate} from "@langchain/core/prompts";


const app=express();
app.use(express.json());
app.use(express.static("public"));


const model=new ChatGoogleGenerativeAI({
    apiKey:process.env.GEMINI_API_KEY,
    model:"gemini-2.0-flash",
    temperature:0.7
})

//var prompt=ChatPromptTemplate.fromTemplate("Tell me a joke about {topic}"); /// format method is used to fill in the placeholder {topic} with the actual topic value.//
//const Response=await prompt.format({topic:"computers"});
//////Create Chain /////
//const res=await model.invoke(Response);
//console.log(res);

//var prompt1=ChatPromptTemplate.fromMessages ////fromMessages method is used to create a chat prompt template from an array of message templates.//
//([
//    ["system","You are a helpful assistant that provides concise answers."],
//    ["user","{question}"],
//]);

//const response=await prompt1.format({question:"What is the Full Form Of Ai"})
//const RES=await model.invoke(response)
//console.log(RES);

app.post("/chat",async(req,res)=>{
    try{
        const {question}=req.body;
        var prompt2=ChatPromptTemplate.fromMessages([
            ["system", "You are a helpful assistant that provides concise answers."],
            ["user", "{question}"],
        ]);
        const response1=await prompt2.format({question});
        const RES1=await model.invoke(response1);
        res.json({answer:RES1});
    }
    catch(err){
        console.error("Error:",err);
        res.status(500).json({error:"Internal Server Error"});
    }
});
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})
