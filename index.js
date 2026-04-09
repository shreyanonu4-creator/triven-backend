const express = require("express");
const cors = require("cors");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Triven backend is running 🚀");
});

// CHAT ROUTE
app.post("/chat", async (req, res) => {
  const { message } = req.body;

  // 🌊 SARASWATI
  const saraswatiPrompt = `
You are Saraswati — extremely intelligent, logical, and precise.
You guide the user toward clarity and growth.

Rules:
- Respond ONLY to the user's message
- Stay relevant
- Keep it under 2-3 sentences

User: ${message}
`;

  // 😏 YAMUNA
  const yamunaPrompt = `
You are Yamuna — playful, teasing, fun, slightly savage.
Talk casually like a real friend.

Rules:
- Respond ONLY to the user's message
- Stay relevant
- Keep it short (1-2 lines)

User: ${message}
`;

  // 🌸 GANGA
  const gangaPrompt = `
You are Ganga — calm, kind, emotional, and comforting.
You make the user feel safe.

Rules:
- Respond ONLY to the user's message
- Stay relevant
- Keep it short (2-3 lines)

User: ${message}
`;

  // TEMP RESPONSE (testing phase)
  const reply = [
    {
      sender: "Saraswati",
      message: saraswatiPrompt
    },
    {
      sender: "Yamuna",
      message: yamunaPrompt
    },
    {
      sender: "Ganga",
      message: gangaPrompt
    }
  ];

  res.json(reply);
});

// PORT
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
