LangChain Lessons – Gemini API + Express.js

This repository contains all my LangChain learning lessons and practice code using Google Gemini 2.0 Flash, LangChain, and Node.js (Express.js).
It includes examples of invoke, batch, stream, streamLog, and prompt templating using ChatPromptTemplate

Project Screenshot:=
![Project Screenshot](./Prompt-templates.png)

Tech Stack:=

Node.js
Express.js
LangChain
Google Gemini API
dotenv

Installation:=
1) Clone the Repository
   git clone https://github.com/SUBBARAOKUNCHALA/langchain-lessons.git
   cd langchain-lessons
2) Install Dependencies
   npm install
3) Setup Environment Variables
   Create a .env file:
   GEMINI_API_KEY=your_api_key_here
   Don't upload your real .env file to GitHub!
   Add this to your .gitignore:
   .env
4) Run the Project
   Start the server:
   node basics.js
   Server runs on:
   http://localhost:3000
   
Features Included:=
This repo demonstrates the following LangChain capabilities:
1. Invoke Method
    Send a single prompt and get a single response.
2. Batch Method
    Send multiple prompts in a single API request.
3. Stream Method
    Receive token-by-token streaming output.
4. StreamLog Method
    Stream output + generation logs.
5. Using ChatPromptTemplate
    Make prompts structured and reusable.
   
Folder Structure:=

langchain-lessons/
│── public/
│── bascics.js
│── package.json
│── package-lock.json
│── README.md
│── .gitignore

Author:=
Subbu
MEAN / Node.js Developer
Learning LangChain & AI Automation

  
