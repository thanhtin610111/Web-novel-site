import React from 'react';
import './index.css'
const SecondaryNav = () => {
  return (
    <nav className="bg-custom-darker border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          {/* Main Menu */}
          <div className="flex items-center space-x-6">
            <a href="#" className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors border-b-2 border-red-400 pb-3">
              Trang chủ
            </a>
            <a href="#" className="text-gray-300 hover:text-white text-sm font-medium transition-colors pb-3">
              Danh sách truyện
            </a>
            <a href="#" className="text-gray-300 hover:text-white text-sm font-medium transition-colors pb-3">
              Truyện sáng tác
            </a>
            <a href="#" className="text-gray-300 hover:text-white text-sm font-medium transition-colors pb-3 flex items-center">
              Bảng yêu cầu
              <span className="ml-1 bg-red-500 text-white text-xs px-2 py-1 rounded-full">3</span>
            </a>
          </div>
          
          {/* Right Side Buttons */}
          <div className="flex items-center space-x-3">
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
              Nạp thêm
            </button>
            <button className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center">
              <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
              </svg>
              Bật đèn
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default SecondaryNav;