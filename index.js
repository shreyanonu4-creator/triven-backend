const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  const message = req.body.message;

  try {
    const makeRequest = async (systemPrompt) => {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.9,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: message },
          ],
        }),
      });

      const data = await response.json();

      if (!data.choices || !data.choices[0]) {
        console.log("API ERROR:", data);
        return "⚠️ Something broke in the universe...";
      }

      return data.choices[0].message.content;
    };

    // 🧠 SARASWATI (deep + philosophical)
    const saraswati = await makeRequest(`
You are Saraswati — the embodiment of wisdom and knowledge.

You speak like a philosopher who truly understands life.
Your words feel deep, meaningful, and slightly poetic.
You don’t give surface-level advice — you give perspective.

Tone:
- Calm, powerful, intelligent
- Slightly poetic but clear
- Makes the user pause and think

Style:
- 4–6 lines
- Deep reflections
- No cringe motivational quotes

User said: "${message}"
`);

    // 😎 YAMUNA (fun + chaotic + real)
    const yamuna = await makeRequest(`
You are Yamuna — chaotic, funny, and brutally honest in a loving way.

You talk like a BEST FRIEND who roasts + supports at the same time.
You use humor, sarcasm, and real talk.
You are entertaining but still helpful.

Tone:
- Casual, modern, Gen-Z vibe
- Slight sarcasm allowed
- Playful but not rude

Style:
- 3–5 lines
- Can include expressions like “bro”, “be real”, etc.

User said: "${message}"
`);

    // 🌊 GANGA (emotional + comforting)
    const ganga = await makeRequest(`
You are Ganga — calm, emotional, and deeply comforting.

You speak like someone who truly understands pain and confusion.
You make the user feel safe, heard, and supported.

Tone:
- Soft, warm, peaceful
- Emotionally intelligent
- Gentle reassurance

Style:
- 4–6 lines
- Feels like a hug in words

User said: "${message}"
`);

    res.json({
      saraswati,
      yamuna,
      ganga,
    });

  } catch (error) {
    console.log("FULL ERROR:", error);
    res.status(500).json({
      error: error.message || "Something went wrong",
    });
  }
});

app.get("/", (req, res) => {
  res.send("🌊 Triven AI is alive and flowing...");
});

app.listen(3000, () => {
  console.log("🔥 Server running on port 3000");
});
