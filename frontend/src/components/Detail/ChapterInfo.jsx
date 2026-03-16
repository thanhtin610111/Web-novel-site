import React from 'react';
import './index.css'
const ChapterInfo = ({ title, author, coverImage }) => {
  return (
    <div className="flex items-center mb-6">
      <img 
        src={coverImage || "https://via.placeholder.com/64x96/4f46e5/ffffff?text=V"} 
        alt="Bìa truyện" 
        className="w-16 h-24 rounded shadow-md mr-4"
      />
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-gray-400 text-sm">Tác giả: {author || "Ẩn danh"}</p>
      </div>
    </div>
  );
};

export default ChapterInfo;