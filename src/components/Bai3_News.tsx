import React, { useState, useEffect } from "react";
import axios from "axios";

interface Article {
  id: number;
  title: string;
  summary: string;
  image_url: string;
  url: string;
  published_at: string;
}

interface ApiResponse {
  results: Article[];
}

const Bai3_News: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get<ApiResponse>(
          "https://api.spaceflightnewsapi.net/v4/articles?limit=10"
        );
        setArticles(response.data.results);
      } catch (err) {
        console.error(err);
      }
    };

    fetchNews();
  }, []);

  return (
    <div>
      <h2>Bài 3: Tin tức Spaceflight</h2>
      {articles.map((article) => (
        <div
          key={article.id}
          style={{ border: "1px solid black", margin: "15px", padding: "10px" }}
        >
          <img
            src={article.image_url}
            alt={article.title}
            style={{ width: "200px", height: "auto" }}
          />
          <h3>{article.title}</h3>
          <p>{article.summary}</p>
          <p>
            Ngày đăng: {new Date(article.published_at).toLocaleString("vi-VN")}
          </p>
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            Đọc bài viết gốc
          </a>
        </div>
      ))}
    </div>
  );
};

export default Bai3_News;
