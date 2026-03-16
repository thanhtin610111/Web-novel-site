import React from 'react';
import './index.css'
const ChapterList = ({ chapters, title = "Danh sách chương" }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <h3 className="text-lg font-semibold mb-3">{title}</h3>
      <ul className="space-y-2 text-sm text-gray-300">
        {chapters.map((chapter, index) => (
          <li key={index}>
            <a href={chapter.url} className="hover:text-white">
              {chapter.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChapterList;