// Load environment variables from .env file
import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config(); // reads API_KEY from .env

const app = express();
app.use(express.json()); // so we can read JSON from React

// POST endpoint to get AI recommendations
app.post("/ai", async (req, res) => {
  const userInput = req.body.prompt; // user input from React

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "mistralai/mistral-7b-instruct", // free model on OpenRouter
        messages: [{ role: "user", content: userInput }]
      })
    });

    const data = await response.json();
    res.json(data); // send API response back to frontend
  } catch (error) {
    console.error("Error calling AI API:", error);
    res.status(500).json({ error: "AI API call failed" });
  }
});

// Start backend server
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
