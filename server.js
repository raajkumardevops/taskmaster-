import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js"

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json()); // VERY IMPORTANT

app.get("/", (req, res) => {
  res.send("TaskMaster API Running 🚀");
});

app.use("/api/tasks", taskRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
