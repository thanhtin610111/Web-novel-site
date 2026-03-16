import React, { useState, useEffect } from "react";
import axios from "axios";
import { User, Lock, Image, Link, FileText, Save, X, Camera, Globe, MessageCircle } from 'lucide-react';

export default function EditProfile() {
  const [formData, setFormData] = useState({
    username: "",
    avatar_url: "",
    password: "",
    bio: "",
    pen_name: "",
    facebook: "",
    discord: "",
    current_password: "",
    confirm_password: ""
  });

  const [activeTab, setActiveTab] = useState('basic');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Lấy thông tin hiện tại từ API
  useEffect(() => {
    axios.get("/api/users/check-session", { withCredentials: true })
      .then(res => {
        if (res.data.loggedIn) {
          setFormData({
            username: res.data.user.username || "",
            avatar_url: res.data.user.avatar_url || "",
            bio: res.data.user.bio || "",
            pen_name: res.data.user.pen_name || "",
            facebook: res.data.user.facebook || "",
            discord: res.data.user.discord || "",
            password: "",
            current_password: "",
            confirm_password: ""
          });
        }
      })
      .catch(err => {
        console.error(err);
        setMessage({ type: 'error', text: 'Không thể tải thông tin người dùng' });
      });
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  
  // Kiểm tra session trước khi update
  try {
    const sessionCheck = await axios.get("/api/users/check-session", { withCredentials: true });
    console.log('Session status:', sessionCheck.data);
    
    if (!sessionCheck.data.loggedIn) {
      setMessage({ type: 'error', text: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' });
      return;
    }
  } catch (err) {
    console.error('Session check failed:', err);
    setMessage({ type: 'error', text: 'Không thể xác thực phiên đăng nhập.' });
    return;
  }

  setIsLoading(true);
  setMessage({ type: '', text: '' });

  // Kiểm tra mật khẩu nếu đang đổi
  if (formData.password && formData.password !== formData.confirm_password) {
    setMessage({ type: 'error', text: 'Mật khẩu xác nhận không khớp' });
    setIsLoading(false);
    return;
  }

  // Chuẩn bị data - chỉ gửi những field cần thiết
  const submitData = {};

  // Luôn gửi các field cơ bản
  if (formData.username && formData.username.trim()) {
    submitData.username = formData.username.trim();
  }
  
  if (formData.avatar_url) {
    submitData.avatar_url = formData.avatar_url;
  }
  
  if (formData.bio) {
    submitData.bio = formData.bio;
  }
  
  if (formData.pen_name) {
    submitData.pen_name = formData.pen_name;
  }
  
  if (formData.facebook) {
    submitData.facebook = formData.facebook;
  }
  
  if (formData.discord) {
    submitData.discord = formData.discord;
  }

  // Chỉ gửi password nếu user muốn đổi
  if (formData.password && formData.password.trim()) {
    if (!formData.current_password) {
      setMessage({ type: 'error', text: 'Vui lòng nhập mật khẩu hiện tại để đổi mật khẩu mới.' });
      setIsLoading(false);
      return;
    }
    submitData.password = formData.password;
    submitData.current_password = formData.current_password;
  }

  console.log('Sending data:', submitData);

  try {
    const response = await axios.put("/api/users/update", submitData, {
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    console.log('Response:', response.data);
    setMessage({ type: 'success', text: response.data.message || 'Thông tin đã được cập nhật thành công!' });
    
    // Clear password fields sau khi update thành công
    setFormData(prev => ({
      ...prev,
      password: "",
      current_password: "",
      confirm_password: ""
    }));
    
    // Reload user data to reflect changes
    const updatedUser = await axios.get("/api/users/check-session", { withCredentials: true });
    if (updatedUser.data.loggedIn) {
      setFormData(prev => ({
        ...prev,
        username: updatedUser.data.user.username || "",
        avatar_url: updatedUser.data.user.avatar_url || "",
        bio: updatedUser.data.user.bio || "",
        pen_name: updatedUser.data.user.pen_name || "",
        facebook: updatedUser.data.user.facebook || "",
        discord: updatedUser.data.user.discord || ""
      }));
    }
    
  } catch (err) {
    console.error('Update error:', err);
    console.error('Error response:', err.response?.data);
    
    setMessage({ 
      type: 'error', 
      text: err.response?.data?.message || err.response?.data?.error || "Có lỗi xảy ra khi cập nhật thông tin" 
    });
  } finally {
    setIsLoading(false);
    setTimeout(() => setMessage({ type: '', text: '' }), 5000);
  }
};

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Kiểm tra kích thước file (5MB)
      if (file.size > 5 * 1024 * 1024) {
        setMessage({ type: 'error', text: 'Kích thước file không được vượt quá 5MB' });
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({
          ...prev,
          avatar_url: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 to-slate-900 text-slate-200">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-100 mb-2">Chỉnh sửa thông tin cá nhân</h1>
          <p className="text-slate-400">Cập nhật thông tin hồ sơ và tùy chỉnh trang cá nhân của bạn</p>
        </div>

        {/* Success/Error Message */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-lg border ${
            message.type === 'success' 
              ? 'bg-emerald-900/30 border-emerald-600/30 text-emerald-300' 
              : 'bg-red-900/30 border-red-600/30 text-red-300'
          }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1">
              <nav className="bg-slate-800/60 rounded-xl p-4 border border-slate-700/50">
                <ul className="space-y-2">
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveTab('basic')}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        activeTab === 'basic' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
                      }`}
                    >
                      <User size={18} />
                      Thông tin cơ bản
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveTab('author')}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        activeTab === 'author' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
                      }`}
                    >
                      <FileText size={18} />
                      Hồ sơ tác giả
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveTab('social')}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        activeTab === 'social' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
                      }`}
                    >
                      <Link size={18} />
                      Mạng xã hội
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveTab('security')}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        activeTab === 'security' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
                      }`}
                    >
                      <Lock size={18} />
                      Bảo mật
                    </button>
                  </li>
                </ul>
              </nav>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="space-y-8">
                {/* Basic Information Tab */}
                {activeTab === 'basic' && (
                  <div className="bg-slate-800/60 rounded-xl p-6 border border-slate-700/50">
                    <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-2">
                      <User size={20} />
                      Thông tin cơ bản
                    </h2>
                    
                    {/* Avatar Upload */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-slate-300 mb-3">Ảnh đại diện</label>
                      <div className="flex items-center gap-6">
                        <div className="relative">
                          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white overflow-hidden">
                            {formData.avatar_url ? (
                              <img src={formData.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                            ) : (
                              (formData.username || 'U').charAt(0).toUpperCase()
                            )}
                          </div>
                          <label className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 rounded-full p-2 cursor-pointer transition-colors">
                            <Camera size={14} />
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleAvatarUpload}
                              className="hidden"
                            />
                          </label>
                        </div>
                        <div className="text-sm text-slate-400">
                          <p>Chọn ảnh JPG, PNG hoặc GIF</p>
                          <p>Kích thước tối đa: 5MB</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Tên hiển thị *
                        </label>
                        <input
                          type="text"
                          name="username"
                          value={formData.username}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-200"
                          placeholder="Nhập tên hiển thị"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Avatar URL
                        </label>
                        <input
                          type="url"
                          name="avatar_url"
                          value={formData.avatar_url}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-200"
                          placeholder="Nhập link ảnh "
                        />
                        <p className="mt-2 text-sm text-slate-400">Hoặc upload ảnh ở trên</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Author Profile Tab */}
                {activeTab === 'author' && (
                  <div className="bg-slate-800/60 rounded-xl p-6 border border-slate-700/50">
                    <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-2">
                      <FileText size={20} />
                      Hồ sơ tác giả
                    </h2>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Bút danh
                        </label>
                        <input
                          type="text"
                          name="pen_name"
                          value={formData.pen_name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-200"
                          placeholder="Nhập bút danh của bạn"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Giới thiệu bản thân
                        </label>
                        <textarea
                          name="bio"
                          value={formData.bio}
                          onChange={handleInputChange}
                          rows="6"
                          maxLength="500"
                          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-200 resize-none"
                          placeholder="Viết một vài dòng giới thiệu về bản thân..."
                        />
                        <p className="mt-2 text-sm text-slate-400">
                          {formData.bio.length}/500 ký tự
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Social Links Tab */}
                {activeTab === 'social' && (
                  <div className="bg-slate-800/60 rounded-xl p-6 border border-slate-700/50">
                    <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-2">
                      <Link size={20} />
                      Liên kết mạng xã hội
                    </h2>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                          <Globe className="text-blue-500" size={16} />
                          Facebook
                        </label>
                        <input
                          type="url"
                          name="facebook"
                          value={formData.facebook}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-200"
                          placeholder="https://facebook.com/your-profile"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                          <MessageCircle className="text-indigo-500" size={16} />
                          Discord
                        </label>
                        <input
                          type="text"
                          name="discord"
                          value={formData.discord}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-200"
                          placeholder="YourName#1234"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Security Tab */}
                {activeTab === 'security' && (
                  <div className="bg-slate-800/60 rounded-xl p-6 border border-slate-700/50">
                    <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-2">
                      <Lock size={20} />
                      Đổi mật khẩu
                    </h2>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Mật khẩu hiện tại
                        </label>
                        <input
                          type="password"
                          name="current_password"
                          value={formData.current_password}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-200"
                          placeholder="Nhập mật khẩu hiện tại"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Mật khẩu mới
                        </label>
                        <input
                          type="password"
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-200"
                          placeholder="Nhập mật khẩu mới (để trống nếu không đổi)"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Xác nhận mật khẩu mới
                        </label>
                        <input
                          type="password"
                          name="confirm_password"
                          value={formData.confirm_password}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-200"
                          placeholder="Xác nhận mật khẩu mới"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-4 pt-6">
                  <button
                    type="button"
                    className="px-6 py-3 text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-2"
                  >
                    <X size={18} />
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center gap-2 text-white"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Đang lưu...
                      </>
                    ) : (
                      <>
                        <Save size={18} />
                        Lưu thay đổi
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}