import express from "express";
import cors from "cors";
import { db } from "./db/index";

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Backend running successfully!" });
});

// Example route
app.get("/products", async (req, res) => {
  try {
    const data = await db.query("SELECT * FROM products");
    res.json(data.rows);
  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ error: "Database query failed" });
  }
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Backend is running on port ${PORT}`);
});
