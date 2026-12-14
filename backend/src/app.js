import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.js";
import maintenanceTasksRouter from "./routes/maintenanceTasks.js";
import categoriiRouter from "./routes/categorii.js";
import { requireAuth } from "./middleware/auth.js";

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error("Origin CORS nepermis"));
  },
}));
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth", authRouter);
app.use("/maintenanceTasks", requireAuth, maintenanceTasksRouter);
app.use("/categorii", categoriiRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Ruta nu există" });
});

app.use((err, req, res, next) => {
  if (err.code === "ER_NO_REFERENCED_ROW_2") {
    return res.status(400).json({ error: "Categoria nu există" });
  }
  console.error(err);
  const status = err.status || 500;
  res
    .status(status)
    .json({ error: status === 500 ? "Eroare internă" : err.message });
});

export default app;
