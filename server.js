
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

app.get("/api/quote/:symbol", async (req, res) => {
  try {
    const apiKey = process.env.FUGLE_API_KEY;
    const symbol = req.params.symbol;

    if (!apiKey) {
      return res.status(500).json({
        error: "FUGLE_API_KEY is missing"
      });
    }

    if (!/^[0-9A-Za-z]+$/.test(symbol)) {
      return res.status(400).json({
        error: "Invalid stock symbol"
      });
    }

    const response = await fetch(
      `https://api.fugle.tw/marketdata/v1.0/stock/intraday/quote/${encodeURIComponent(symbol)}`,
      {
        headers: {
          "X-API-KEY": apiKey
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Fugle API error",
        details: data
      });
    }

    res.json(data);

  } catch (error) {
    res.status(500).json({
      error: "Server error",
      message: error.message
    });
  }
});

app.get("/api/quote-summary/:symbol", async (req, res) => {
  try {
    const apiKey = process.env.FUGLE_API_KEY;
    const symbol = req.params.symbol;

    if (!apiKey) {
      return res.status(500).json({ error: "FUGLE_API_KEY is missing" });
    }

    if (!/^[0-9A-Za-z]+$/.test(symbol)) {
      return res.status(400).json({ error: "Invalid stock symbol" });
    }

    const response = await fetch(
      `https://api.fugle.tw/marketdata/v1.0/stock/intraday/quote/${symbol}`,
      {
        headers: { "X-API-KEY": apiKey }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Fugle API error",
        details: data
      });
    }

    res.json({
      name: data.name,
      symbol: data.symbol,
      date: data.date,
      price: data.lastPrice,
      change: data.change,
      changePercent: data.changePercent,
      open: data.openPrice,
      high: data.highPrice,
      low: data.lowPrice,
      average: data.avgPrice,
      volume: data.total?.tradeVolume,
      tradeValue: data.total?.tradeValue,
      bids: data.bids?.slice(0, 5),
      asks: data.asks?.slice(0, 5),
      isClose: data.isClose
    });
  } catch (error) {
    res.status(500).json({
      error: "Server error",
      message: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
