import express from "express";
import cors from "cors";
import router from "./routes"; // This points to your src/routes/index.ts

const app = express();

app.use(cors());
app.use(express.json());

// Main API Route
app.use("/api", router);

app.get("/", (req, res) => {
  res.send("Portfolio Backend API is live!");
});

export default app;