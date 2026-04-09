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
  const { message, history } = req.body;

  // TEMP SIMPLE RESPONSE (to test)
  const reply = [
    {
      sender: "Saraswati",
      message: "Think carefully before deciding. What exactly is confusing you?",
    },
    {
      sender: "Yamuna",
      message: "Arre chill yaar 😏 life itni serious nahi hoti",
    },
    {
      sender: "Ganga",
      message: "It’s okay, you don’t have to figure everything out right now 🌸",
    }
  ];

  res.json(reply);
});

// PORT
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
