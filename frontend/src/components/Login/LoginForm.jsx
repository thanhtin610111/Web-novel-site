import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const LoginForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  });
  const [error, setError] = useState('');

  // Kiểm tra session 
  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await axios.get('http://localhost:5002/api/users/check-session', {
          withCredentials: true, 
        });
        // Nếu đã đăng nhập thì redirect về trang chủ
        if (response.data.loggedIn) {
          navigate('/');
        }
      } catch (error) {
        console.error('Lỗi khi gọi check-session:', error);
      }
    };

    checkSession();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axios.post(
        'http://localhost:5002/api/users/login',
        {
          email: formData.email,
          password: formData.password
        },
        { withCredentials: true } // để cookie session lưu về trình duyệt
      );

      if (res.data.message === 'Đăng nhập thành công') {
        navigate('/');
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Có lỗi xảy ra. Vui lòng thử lại.');
      }
    }
  };

  return (
    <div className="max-w-md w-full space-y-8 bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-700">
      <div>
        <h2 className="mt-2 text-center text-2xl font-extrabold text-white">Đăng nhập</h2>
        <p className="text-center text-gray-400 text-sm mt-1">Chào mừng bạn quay trở lại!</p>
      </div>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="rounded-md shadow-sm space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300">Tên đăng nhập</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Nhập tên đăng nhập"
              className="appearance-none w-full px-3 py-2 bg-gray-700 text-white placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300">Mật khẩu</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="Nhập mật khẩu"
              className="appearance-none w-full px-3 py-2 bg-gray-700 text-white placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center text-gray-300">
            <input
              type="checkbox"
              name="remember"
              checked={formData.remember}
              onChange={handleChange}
              className="form-checkbox h-4 w-4 text-blue-600 bg-gray-800 border-gray-600 rounded"
            />
            <span className="ml-2">Ghi nhớ tôi</span>
          </label>
          <a href="#" className="text-blue-500 hover:underline">Quên mật khẩu?</a>
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <div>
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium bg-blue-600 hover:bg-blue-700 transition"
          >
            Đăng nhập
          </button>
        </div>
      </form>

      <div className="text-center text-sm text-gray-400">
        Chưa có tài khoản?{' '}
        <a href="/register" className="text-blue-500 hover:underline">Đăng ký ngay</a>
      </div>
    </div>
  );
};

export default LoginForm;
