import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './index.css';

const Navbar = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState(null);
  const [avatarUrl, setAvatarUrl] = useState(null); // Thêm state cho avatar
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const res = await axios.get('http://localhost:5002/api/users/check-session', { withCredentials: true });
        if (res.data.loggedIn) {
          setUsername(res.data.user.username);
          setAvatarUrl(res.data.user.avatar_url); // Lấy avatar_url từ response
          localStorage.setItem('username', res.data.user.username);
          localStorage.setItem('avatarUrl', res.data.user.avatar_url || ''); // Lưu avatar vào localStorage
        } else {
          setUsername(null);
          setAvatarUrl(null);
          localStorage.removeItem('username');
          localStorage.removeItem('avatarUrl');
        }
      } catch (error) {
        console.error('Không thể kiểm tra session:', error);
        setUsername(null);
        setAvatarUrl(null);
        localStorage.removeItem('username');
        localStorage.removeItem('avatarUrl');
      }
    };
    fetchSession();
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5002/api/users/logout', {}, { withCredentials: true });
    } catch (err) {
      console.error('Lỗi khi logout:', err);
    }
    localStorage.removeItem('username');
  
    setUsername(null);
    setAvatarUrl(null);
    setDropdownOpen(false);
  };

  // Hàm điều hướng đến trang chỉnh sửa thông tin
  const handleEditProfile = () => {
    setDropdownOpen(false);
    navigate('/profile/edit');
  };

  // Hàm điều hướng đến trang thông tin cá nhân
  const handleViewProfile = () => {
    setDropdownOpen(false);
    navigate('/profile');
  };
  // Hàm điều hướng đến trang setting
  const handleSetting = () => {
    setDropdownOpen(false);
    navigate('/dashboard');
  };

  // Component Avatar với fallback
  const AvatarComponent = ({ size = "w-6 h-6", textSize = "text-xs" }) => {
    const [imageError, setImageError] = useState(false);
    
    if (avatarUrl && !imageError) {
      return (
        <img 
          src={avatarUrl} 
          alt={`Avatar của ${username}`}
          className={`${size} rounded-full object-cover border-2 border-white/20`}
          onError={() => setImageError(true)}
        />
      );
    }
    
    return (
      <div className={`${size} bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center ${textSize} font-bold text-white`}>
        {username?.charAt(0).toUpperCase()}
      </div>
    );
  };

  // Đóng dropdown khi click bên ngoài
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownOpen && !event.target.closest('.relative')) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  return (
    <nav className="bg-custom-dark border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <img
                className="h-10 w-10 rounded-full"
                src="D:\Đồ án\WebNovel\frontend\src\assets\1234DD.png"
                alt="Logo"
              />
              <span className="ml-3 text-xl font-bold text-white">Tên trang web</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Tìm kiếm truyện..."
                className="w-full bg-gray-800 text-white placeholder-gray-400 px-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                <svg
                  className="h-5 w-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          {/* Auth / User Dropdown */}
          <div className="flex items-center space-x-4">
            {username ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center space-x-2 transition-colors"
                >
                  {/* Avatar với fallback */}
                  <AvatarComponent />
                  <span>Xin chào, {username}</span>
                  {/* Dropdown arrow */}
                  <svg 
                    className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
                
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg z-100 border border-gray-200">
                    {/* User info header */}
                    <div className="px-4 py-3 border-b border-gray-100">
                      <div className="flex items-center space-x-3">
                        {/* Avatar lớn hơn trong dropdown */}
                        <AvatarComponent size="w-8 h-8" textSize="text-sm" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{username}</p>
                          <p className="text-xs text-gray-500">Thành viên</p>
                        </div>
                      </div>
                    </div>

                    {/* Menu items */}
                    <div className="py-1"  >
                      <button
                        onClick={handleViewProfile}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      >
                        <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                        </svg>
                        Hồ sơ cá nhân
                      </button>

                      <button
                        onClick={handleEditProfile}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      >
                        <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                        </svg>
                        Chỉnh sửa thông tin
                      </button>

                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          window.location.href = '/my-novels';
                        }}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      >
                        <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                        </svg>
                        Truyện của tôi
                      </button>

                      <button
                        onClick={handleSetting}
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      >
                        <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        </svg>
                        Cài đặt
                      </button>
                    </div>

                    {/* Logout section */}
                    <div className="border-t border-gray-100 py-1">
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                        </svg>
                        Đăng xuất
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <a href="/login">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                    Đăng nhập
                  </button>
                </a>
                <a href="/register">
                  <button className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                    Đăng ký
                  </button>
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;