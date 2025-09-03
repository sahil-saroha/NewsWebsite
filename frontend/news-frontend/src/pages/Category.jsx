import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api";
import NewsCard from "../components/NewsCard";

function Category() {
  const { name } = useParams();
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const fetchCategoryNews = async () => {
      try {
        const res = await API.get(`/news?q=${name}`);
        setArticles(res.data.articles || []);
      } catch (err) {
        console.error("Error:", err.message);
      }
    };
    fetchCategoryNews();
  }, [name]);

  return (
    <div>
      <h2 className="mb-4 text-capitalize">{name} News</h2>
      <div className="row">
        {articles.map((a, idx) => (
          <NewsCard key={idx} article={a} />
        ))}
      </div>
    </div>
  );
}

export default Category;
