function NewsCard({ article }) {
  if (!article) return null; // safety

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm border-0 rounded-3">
        <img
          src={article.image || "https://via.placeholder.com/400x200"}
          className="card-img-top"
          alt={article.title || "news"}
          style={{ height: "200px", objectFit: "cover" }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title fw-bold">
            {article.title || "No title available"}
          </h5>
          <p className="card-text text-muted flex-grow-1">
            {article.description || "No description available"}
          </p>
          <a
            href={article.url || "#"}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-sm mt-auto"
          >
            Read More →
          </a>
        </div>
        <div className="card-footer text-muted small">
          {article.source?.name || "Unknown Source"} •{" "}
          {article.publishedAt
            ? new Date(article.publishedAt).toLocaleDateString()
            : ""}
        </div>
      </div>
    </div>
  );
}

export default NewsCard;
