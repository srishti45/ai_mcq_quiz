require("dotenv").config();
const express = require("express");
const path = require("path");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

console.log("AIzaSyCv8BRVzGMvjjSGv4ZRMYCzlkkUI1bUfEw", process.env.GEMINI_API_KEY ? "LOADED" : "MISSING");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/generate", async(req, res) => {
    try {
        const { topic } = req.body;
        console.log("📌 Topic:", topic);

        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `Generate 10 MCQ questions on ${topic} in JSON format only.`;

        const result = await model.generateContent(prompt);

        const text = result.response.text();
        console.log("🤖 AI RAW:", text);

        res.json({ ok: true, data: text });

    } catch (err) {
        console.error("🔥 BACKEND ERROR:", err);
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});