import express from "express";
import axios from "axios";
import News from "../models/News.js";

const router = express.Router();

// GET /api/news?q=india
router.get("/", async (req, res) => {
  try {
    const { q } = req.query; 
    const apiKey = process.env.GNEWS_API_KEY;

    console.log("Backend API Key:", apiKey);
    const response = await axios.get(
      `https://gnews.io/api/v4/search?q=${q}&lang=en&country=in&max=10&apikey=${apiKey}`
    );

    const articles = response.data.articles;

    // ✅ Save articles to DB (ignore duplicates)
    for (let article of articles) {
      await News.updateOne(
        { url: article.url }, // duplicate check
        {
          title: article.title,
          description: article.description,
          content: article.content,
          url: article.url,
          image: article.image,
          publishedAt: article.publishedAt,
          source: article.source,
        },
        { upsert: true } // agar exist nahi hai toh insert karega
      );
    }

    res.json({ message: "✅ News fetched & saved", articles });
  } catch (error) {
    console.error("Error fetching news:", error.message);
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

export default router;
