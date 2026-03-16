import React from 'react';
import StoryItem from './StoryItem';
import './index.css'
const PopularStories = ({ stories }) => {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center">
          NỔI BẬT
          <svg className="ml-2 w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
          </svg>
        </h2>
        
        {/* Filter Tabs */}
        <div className="flex space-x-4 mb-4">
          <button className="text-red-400 border-b-2 border-red-400 pb-1 text-sm font-medium">Ngày</button>
          <button className="text-gray-400 hover:text-white pb-1 text-sm font-medium">Tuần</button>
          <button className="text-gray-400 hover:text-white pb-1 text-sm font-medium">Toàn thời gian</button>
        </div>
      </div>

      <div className="space-y-4">
        {stories.map((story, index) => (
          <StoryItem key={index} story={story} />
        ))}
      </div>
    </div>
  );
};

export default PopularStories;