import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Anthropic from "@anthropic-ai/sdk";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await client.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 300,
      messages: [
        { role: "user", content: message }
      ]
    });

    res.json({
      reply: response.content[0].text
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Claude error" });
  }
});

app.listen(3000, () => {
  console.log("AI Agent running on http://localhost:3000");
});
