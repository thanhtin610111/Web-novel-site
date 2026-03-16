import React from 'react';
import './index.css'
const StoryItem = ({ story }) => {
  return (
    <div className="flex items-start space-x-3">
      <div className="w-16 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded flex-shrink-0 bg-cover bg-center" style={{backgroundImage: `url(${story.image})`}}></div>
      <div className="flex-1">
        <h4 className="text-white font-medium text-sm mb-1">{story.title}</h4>
        <p className="text-green-400 text-xs mb-1">{story.status}</p>
        <p className="text-gray-400 text-xs">{story.lastChapter}</p>
      </div>
    </div>
  );
};

export default StoryItem;