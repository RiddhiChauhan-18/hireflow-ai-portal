import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.post("/apply", (req, res) => {
  console.log("Received Data:", req.body);
  res.json({ message: "Application received successfully" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});