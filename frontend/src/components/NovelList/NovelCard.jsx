import React from 'react';

const NovelCard = ({ novel }) => {
  return (
    <div className="bg-custom-card border border-custom-border rounded-lg overflow-hidden shadow hover:shadow-lg transition duration-300">
      <div className="relative h-60">
        <img src={novel.image} alt={novel.title} className="w-full h-full object-cover" />
        <span className={`absolute top-2 left-2 text-xs px-2 py-1 rounded font-semibold ${novel.status === 'Đang tiến hành' ? 'bg-green-600' : 'bg-red-600'}`}>
          {novel.status}
        </span>
      </div>
      <div className="p-4">
        <h2 className="text-lg font-bold mb-2">{novel.title}</h2>
        <div className="flex flex-wrap gap-2 text-xs mb-3">
          {novel.tags.map((tag, index) => (
            <span key={index} className={`bg-${tag.color}-600 px-2 py-1 rounded`}>
              {tag.name}
            </span>
          ))}
        </div>
        <a href="#" className="text-blue-400 text-sm hover:underline">Xem chi tiết</a>
      </div>
    </div>
  );
};

export default NovelCard;