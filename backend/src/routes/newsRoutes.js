import express from "express";
import { checkNews } from "../controllers/newsController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// protect this route
router.post("/check-news", authMiddleware, checkNews);

export default router;
