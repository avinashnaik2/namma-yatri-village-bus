import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Mock weather data
  app.get("/api/weather", (req, res) => {
    const villages = ["Mandya", "Ramanagara", "Channapatna", "Maddur", "Kanakapura", "Magadi", "Mysuru"];
    const village = req.query.village || "Mandya";
    res.json({
      village,
      temp: 28 + Math.floor(Math.random() * 5),
      condition: "Partly Cloudy",
      humidity: "65%"
    });
  });

  // Mock occupancy for buses
  app.get("/api/occupancy/:busId", (req, res) => {
    const levels = ["low", "medium", "high"];
    res.json({
      busId: req.params.busId,
      occupancy: levels[Math.floor(Math.random() * levels.length)]
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
