import React from 'react';
import './index.css'
const RecommendedList = ({ novels, title = "Có thể bạn thích" }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <h3 className="text-lg font-semibold mb-3">{title}</h3>
      <ul className="space-y-3 text-sm">
        {novels.map((novel, index) => (
          <li key={index}>
            <a href={novel.url} className="hover:text-white">
              {novel.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecommendedList;