import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// Lucky number endpoint
app.get("/lucky", (req, res) => {
  const name = req.query.name || "Guest";
  const luckyNumber = Math.floor(Math.random() * 100) + 1;
  res.json({
    user: name,
    luckyNumber,
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Lucky Number Service running at http://localhost:${PORT}`);
});

export default app;
