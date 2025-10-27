import React, { useEffect, useState } from 'react';
import NewsItem from './NewsItem';

const NewsBoard = ({category}) => {
  const [article, setArticle] = useState([]);

  useEffect(() => {
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`;
    fetch(url)
      .then(response => response.json())
      .then(data => setArticle(data.articles || []));
  }, [category]);

  return (
    <div className="text-center">
      <h2 className="mb-4">
        Latest <span className="badge bg-danger">News</span>
      </h2>

      {/* One flex container for all cards */}
      <div
        className="container d-flex flex-row flex-wrap justify-content-center align-items-center overflow-auto p-3"
        style={{ gap: '1rem' }}
      >
        {article.map((news, idx) => (
          <NewsItem
            key={idx}
            title={news.title}
            description={news.description}
            src={news.urlToImage}
            url={news.url}
          />
        ))}
      </div>
    </div>
  );
};

export default NewsBoard;
