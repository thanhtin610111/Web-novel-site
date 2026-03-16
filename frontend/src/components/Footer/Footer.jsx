import React from 'react';
import './index.css'
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Cột 1: Logo + Mô tả */}
        <div>
          <h2 className="text-white text-lg font-bold mb-3">NovelHub</h2>
          <p className="text-sm">Nền tảng đọc truyện hiện đại, cập nhật nhanh, giao diện thân thiện với người dùng Việt.</p>
        </div>

        {/* Cột 2: Điều hướng */}
        <div>
          <h3 className="text-white text-md font-semibold mb-3">Điều hướng</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Trang chủ</a></li>
            <li><a href="#" className="hover:text-white">Thể loại</a></li>
            <li><a href="#" className="hover:text-white">Nổi bật</a></li>
            <li><a href="#" className="hover:text-white">Liên hệ</a></li>
          </ul>
        </div>

        {/* Cột 3: Hỗ trợ */}
        <div>
          <h3 className="text-white text-md font-semibold mb-3">Hỗ trợ</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Câu hỏi thường gặp</a></li>
            <li><a href="#" className="hover:text-white">Báo lỗi</a></li>
            <li><a href="#" className="hover:text-white">Chính sách riêng tư</a></li>
            <li><a href="#" className="hover:text-white">Điều khoản sử dụng</a></li>
          </ul>
        </div>

        {/* Cột 4: Mạng xã hội */}
        <div>
          <h3 className="text-white text-md font-semibold mb-3">Kết nối</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white"></a>
            <a href="#" className="hover:text-white"></a>
            <a href="#" className="hover:text-white"></a>
            <a href="#" className="hover:text-white"></a>
          </div>
        </div>
      </div>

      {/* Gạch chân */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
        © 2025 NovelHub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;