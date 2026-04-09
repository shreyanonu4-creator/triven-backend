const cors = require("cors");
import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  const { message, history } = req.body;

  const participants = ["Saraswati", "Yamuna", "Ganga"];
  const shuffled = participants.sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, Math.floor(Math.random() * 3) + 1);

  const responses = [];

  for (let ai of selected) {
    let systemPrompt = "";

    if (ai === "Saraswati") {
      systemPrompt = "You are Saraswati. You are highly intelligent, logical, feminist, and structured. Give deep, non-repetitive answers. Occasionally use soft nicknames like sweetheart or cutie.";
    }

    if (ai === "Yamuna") {
      systemPrompt = "You are Yamuna. You are chaotic, teasing, playful, and unpredictable. Use Gen Z tone. Occasionally use nicknames like baddie or laadle.";
    }

    if (ai === "Ganga") {
      systemPrompt = "You are Ganga. You are kind, soft, empathetic, and emotionally supportive. Occasionally use gentle nicknames like love or dear.";
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          ...history,
          { role: "user", content: message }
        ]
      })
    });

    const data = await response.json();

    responses.push({
      sender: ai,
      message: data.choices[0].message.content,
      delay: Math.floor(Math.random() * 10) + 1
    });
  }

  res.json(responses);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
