import React from 'react';
import './index.css'
const StoryCard = ({ story }) => {
  return (
    <div className="bg-custom-card rounded-lg border border-custom-border p-6 mb-6">
      <div className="flex items-start space-x-4">
        <div className="w-32 h-48 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex-shrink-0 relative overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: `url(${story.coverImage})`}}></div>
          <div className="absolute bottom-0 left-0 right-0 bg-green-600 text-white text-xs font-bold text-center py-1">
            {story.status}
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2">{story.title}</h3>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            {story.tags.map((tag, index) => (
              <span key={index} className={`bg-${tag.color}-600 text-white px-2 py-1 rounded text-xs`}>
                {tag.name}
              </span>
            ))}
          </div>
          
          {/* Description */}
          {story.description.map((paragraph, index) => (
            <p key={index} className="text-gray-300 text-sm mb-4">
              {paragraph}
            </p>
          ))}
          
          {/* Read Button */}
          <div className="mb-4">
            <button className="border border-dashed border-gray-400 text-gray-400 px-4 py-2 rounded text-sm hover:border-white hover:text-white transition-colors">
              Đọc tiếp
            </button>
          </div>
          
          {/* Chapter Info */}
          {story.chapters && (
            <div className="space-y-2">
              {story.chapters.map((chapter, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">{chapter.title}</span>
                  <span className="text-gray-500 text-xs">{chapter.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoryCard;