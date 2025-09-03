import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import newsRoutes from "./routes/news.js"; 
import { authMiddleware } from "./middleware/authMiddleware.js";



// Load env vars (correct path)
dotenv.config({ path: "./../.env" });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Connect DB
connectDB();
app.use(cors({
  origin: "http://localhost:5173",   // frontend URL
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
// Routes
app.use("/api/auth", authRoutes);
app.use("/api/news", newsRoutes);

// 🔒 Protected Route Example
app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "Access granted ✅",
    user: req.user,
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log("Loaded GNEWS_API_KEY:", process.env.GNEWS_API_KEY); // ✅ Debug ke liye
});
