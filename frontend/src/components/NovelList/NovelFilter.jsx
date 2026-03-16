import React from 'react';

const NovelFilter = () => {
  const statusOptions = ['Đang tiến hành', 'Hoàn Thành', 'Tạm ngưng'];
  const genreOptions = ['Action', 'Adventure', 'Comedy'];

  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <h3 className="text-xl font-semibold mb-3 text-white">Bộ Lọc</h3>
      
      <h3 className="text-sm font-semibold mb-3 text-white mt-4">Tình Trạng</h3>
      <ul className="grid grid-cols-2 gap-2 text-sm text-gray-300">
        {statusOptions.map((option, index) => (
          <li key={`status-${index}`}>
            <label className="flex items-start space-x-2 min-w-0">
              <input 
                type="checkbox" 
                className="form-checkbox mt-1 h-4 w-4 text-indigo-600 bg-gray-700 border-gray-600 rounded flex-shrink-0" 
              />
              <span className="break-words leading-tight">{option}</span>
            </label>
          </li>
        ))}
      </ul>

      <h3 className="text-sm font-semibold mb-3 text-white mt-4">Thể loại</h3>
      <ul className="grid grid-cols-2 gap-2 text-sm text-gray-300">
        {genreOptions.map((option, index) => (
          <li key={`genre-${index}`}>
            <label className="flex items-start space-x-2 min-w-0">
              <input 
                type="checkbox" 
                className="form-checkbox mt-1 h-4 w-4 text-indigo-600 bg-gray-700 border-gray-600 rounded flex-shrink-0" 
              />
              <span className="break-words leading-tight">{option}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NovelFilter;