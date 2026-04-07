const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/check", (req, res) => {
  const { url } = req.body;

  if (
    url.includes("login") ||
    url.includes("verify") ||
    url.includes("bank") ||
    url.includes("@") ||
    url.includes("-secure")
  ) {
    return res.json({ result: "⚠️ Phishing Website Detected" });
  }

  return res.json({ result: "✅ Safe Website" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
