import React from 'react';
import './index.css'
const ChapterContent = ({ title, content, prevChapter, nextChapter }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold text-red-400 mb-4">{title}</h2>
      
      <div className="bg-custom-card border border-custom-border rounded-lg p-6 leading-7 text-gray-200 prose prose-invert max-w-none">
        {content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      
      <div className="flex justify-between items-center mt-8">
        {prevChapter && (
          <a href={prevChapter.url} className="text-sm text-blue-400 hover:text-blue-300">
            ← {prevChapter.label}
          </a>
        )}
        {nextChapter && (
          <a href={nextChapter.url} className="text-sm text-blue-400 hover:text-blue-300">
            {nextChapter.label} →
          </a>
        )}
      </div>
    </div>
  );
};

export default ChapterContent;