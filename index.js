const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  const message = req.body.message;

  try {
    // 🌊 Saraswati
    const saraswatiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are Saraswati — wise, calm, intelligent. Give thoughtful, slightly philosophical answers. Keep it short (2-3 lines) and relevant.",
          },
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    const saraswatiData = await saraswatiRes.json();

    // 😎 Yamuna
    const yamunaRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are Yamuna — chill, funny, friendly. Talk casually like a friend, add light humor. Keep it short.",
          },
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    const yamunaData = await yamunaRes.json();

    // 💙 Ganga
    const gangaRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are Ganga — calm, emotional, comforting. Be supportive and peaceful. Keep it short.",
          },
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    const gangaData = await gangaRes.json();

    res.json({
      saraswati: saraswatiData.choices[0].message.content,
      yamuna: yamunaData.choices[0].message.content,
      ganga: gangaData.choices[0].message.content,
    });
  } catch (error) {
    console.log("FULL ERROR:", error);
    res.status(500).json({
      error: error.message || "Something went wrong",
    });
  }
});

app.get("/", (req, res) => {
  res.send("Triven AI running 🚀");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
