import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "running",
    service: "Fugle Realtime Bridge"
  });
});

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.get("/api/quote/:symbol", (req, res) => {
  res.status(501).json({
    message: "Fugle realtime connection not configured yet",
    symbol: req.params.symbol
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
