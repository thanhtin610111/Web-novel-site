import React, { useState } from 'react';
import axios from 'axios';

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [agreed, setAgreed] = useState(false); // ✅ Trạng thái checkbox
  const [message, setMessage] = useState('');

  // Xử lý khi thay đổi input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Gửi dữ liệu lên server
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!agreed) {
      setMessage('Bạn phải đồng ý với Điều khoản dịch vụ');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage('Mật khẩu nhập lại không khớp');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5002/api/users/register', {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

      setMessage(res.data.message);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Lỗi kết nối server');
    }
  };

  return (
    <div className="max-w-md w-full space-y-8 bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-700">
      <div>
        <h2 className="mt-2 text-center text-2xl font-extrabold text-white">Tạo tài khoản</h2>
        <p className="text-center text-gray-400 text-sm mt-1">Tham gia cộng đồng đọc truyện ngay hôm nay!</p>
      </div>

      {message && <p className="text-center text-sm text-red-400">{message}</p>}

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="rounded-md shadow-sm space-y-4">
          {[
            { name: 'username', label: 'Username', type: 'text' },
            { name: 'email', label: 'Email', type: 'email' },
            { name: 'password', label: 'Mật khẩu', type: 'password' },
            { name: 'confirmPassword', label: 'Nhập lại mật khẩu', type: 'password' }
          ].map((field, i) => (
            <div key={i}>
              <label htmlFor={field.name} className="block text-sm font-medium text-gray-300">
                {field.label}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                value={formData[field.name]}
                onChange={handleChange}
                required
                className="appearance-none w-full px-3 py-2 bg-gray-700 text-white placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}
        </div>

        {/* Checkbox bắt buộc */}
        <div className="flex items-center text-sm text-gray-300">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="form-checkbox h-4 w-4 text-blue-600 bg-gray-800 border-gray-600 rounded"
          />
          <span className="ml-2">
            Tôi đồng ý với{' '}
            <a href="#" className="text-blue-500 hover:underline">
              Điều khoản dịch vụ
            </a>
          </span>
        </div>

        {/* Nút đăng ký bị disable nếu chưa tick */}
        <button
          type="submit"
          disabled={!agreed}
          className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium transition ${
            agreed
              ? 'bg-green-600 hover:bg-green-700'
              : 'bg-gray-500 cursor-not-allowed'
          }`}
        >
          Đăng ký
        </button>
      </form>

      <p className="text-center text-sm text-gray-400">
        Đã có tài khoản?{' '}
        <a href="/login" className="text-blue-500 hover:underline">
          Đăng nhập
        </a>
      </p>
    </div>
  );
};

export default RegisterForm;
