import { useEffect, useState } from "react";
import API from "../api";
import NewsCard from "../components/NewsCard";

function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await API.get("/news?q=india");
        console.log("👉 Backend response:", res.data); // Debug

        // Check if response has `articles`
        if (res.data.articles) {
          setArticles(res.data.articles);
        } else {
          setArticles([]); // fallback
        }
      } catch (err) {
        console.error("❌ Error fetching news:", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="container my-4">
      <h2 className="mb-4 fw-bold">📰 Latest News (India)</h2>

      {loading ? (
        <p>Loading news...</p>
      ) : articles.length === 0 ? (
        <p>No news articles found.</p>
      ) : (
        <div className="row">
          {articles.map((a, idx) => (
            <NewsCard key={idx} article={a} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
