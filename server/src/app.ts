import express from "express";
import cors from "cors";

import importRoutes from "./routes/import.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_, res) => {
  res.json({
    success: true,
    message: "GrowEasy AI Importer API is running",
  });
});

app.use("/api/import", importRoutes);

export default app;