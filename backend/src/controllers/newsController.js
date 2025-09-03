import News from "../models/News.js";

export const checkNews = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: "Text is required ❌" });

    // dummy prediction
    const result = Math.random() > 0.5 ? "Real" : "Fake";

    const news = new News({
      text,
      result,
      userId: req.user.id, // from JWT
    });

    await news.save();
    res.status(200).json(news);
  } catch (error) {
    res.status(500).json({ message: "Error checking news ❌", error: error.message });
  }
};
