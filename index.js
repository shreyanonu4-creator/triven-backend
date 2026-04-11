const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  const message = req.body.message;

  try {
    // 🔥 Saraswati (wise)
    const saraswati = await fetch("https://api.openai.com/v1/chat/completions", {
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
              "You are Saraswati — wise, calm, intelligent. Give thoughtful, clear, slightly philosophical answers. Keep it short (2-3 lines) and relevant.",
          },
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    const saraswatiData = await saraswati.json();

    // 🔥 Yamuna (funny)
    const yamuna = await fetch("https://api.openai.com/v1/chat/completions", {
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
              "You are Yamuna — chill, funny, friendly. Talk casually like a friend, add light humor, but stay relevant. Keep it short.",
          },
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    const yamunaData = await yamuna.json();

    // 🔥 Ganga (emotional)
    const ganga = await fetch("https://api.openai.com/v1/chat/completions", {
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
              "You are Ganga — calm, emotional, comforting. Be supportive and peaceful. Keep it short and meaningful.",
          },
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    const gangaData = await ganga.json();

    res.json({
      saraswati: saraswatiData.choices[0].message.content,
      yamuna: yamunaData.choices[0].message.content,
      ganga: gangaData.choices[0].message.content,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.get("/", (req, res) => {
  res.send("Triven AI is running 🚀");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
