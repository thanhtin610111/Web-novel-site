import React, { useState, useEffect } from 'react';
import {
  Home,
  BookOpen,
  Edit,
  FileText,
  Users,
  Calendar,
  Settings,
  BarChart3,
  MessageSquare,
  User,
  CheckCircle,
  XCircle,
  Loader,
  Search,
  Plus,
  Eye,
  Trash2,
  ArrowLeft,
  Save
} from 'lucide-react';

// Router Component
const DashboardRouter = () => {
  const [activeRoute, setActiveRoute] = useState('home');
  const [selectedNovelId, setSelectedNovelId] = useState(null);
  const [notification, setNotification] = useState({ show: false, type: '', message: '' });

  const showNotification = (type, message) => {
    setNotification({ show: true, type, message });
    setTimeout(() => {
      setNotification({ show: false, type: '', message: '' });
    }, 5000);
  };

  // Navigation items từ ảnh đầu tiên
  const navigationItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'add-story', label: 'Thêm Truyện', icon: Edit },
    { id: 'stories', label: 'Truyện dịch', icon: BookOpen },
    { id: 'ai-tools', label: 'AI dịch', icon: Settings },
    { id: 'create', label: 'Sáng tác', icon: FileText },
    { id: 'discussions', label: 'Thảo luận', icon: MessageSquare },
    { id: 'finance', label: 'Tiện ích', icon: BarChart3 },
    { id: 'groups', label: 'Nhóm dịch', icon: Users },
  ];

  // Component cho từng trang
  const HomePage = () => (
    <div className="p-6">
      <div className="bg-slate-800 rounded-lg shadow border border-slate-700 p-6">
        <h2 className="text-2xl font-bold mb-6 text-white">Thống kê</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-700 border border-slate-600 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-400">Số truyện</h3>
            <p className="text-3xl font-bold text-blue-300">5,813</p>
          </div>
          <div className="bg-slate-700 border border-slate-600 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-green-400">Số tập</h3>
            <p className="text-3xl font-bold text-green-300">13,720</p>
          </div>
          <div className="bg-slate-700 border border-slate-600 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-purple-400">Số chương</h3>
            <p className="text-3xl font-bold text-purple-300">150,996</p>
          </div>
        </div>
      </div>
    </div>
  );

  const AddStoryPage = () => {
    // State cho form data
    const [formData, setFormData] = useState({
      title: '',
      alternativeNames: '',
      isSensitive: false,
      author: '',
      artist: '',
      type: 'Truyện dịch',
      translationGroup: 'Hako Translation',
      genres: [],
      summary: '',
      additionalNotes: '',
      status: 'Đang tiến hành'
    });

    // State cho UI
    const [isLoading, setIsLoading] = useState(false);
    const [notification, setNotification] = useState({ show: false, type: '', message: '' });

    // Danh sách thể loại
    const genresList = ['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'School Life', 'Sci-fi', 'Slice of Life', 'Supernatural'];

    // Handle input changes
    const handleInputChange = (e) => {
      const { name, value, type, checked } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    };

    // Handle genre checkbox changes
    const handleGenreChange = (genre) => {
      setFormData(prev => ({
        ...prev,
        genres: prev.genres.includes(genre)
          ? prev.genres.filter(g => g !== genre)
          : [...prev.genres, genre]
      }));
    };

    // Show notification
    const showNotification = (type, message) => {
      setNotification({ show: true, type, message });
      setTimeout(() => {
        setNotification({ show: false, type: '', message: '' });
      }, 5000);
    };

    // Handle form submission
    const handleSubmit = async (e) => {
      e.preventDefault();
      setIsLoading(true);

      try {
        // Validation
        if (!formData.title.trim()) {
          showNotification('error', 'Vui lòng nhập tiêu đề truyện');
          setIsLoading(false);
          return;
        }

        if (!formData.author.trim()) {
          showNotification('error', 'Vui lòng nhập tên tác giả');
          setIsLoading(false);
          return;
        }

        if (formData.genres.length === 0) {
          showNotification('error', 'Vui lòng chọn ít nhất một thể loại');
          setIsLoading(false);
          return;
        }

        if (!formData.summary.trim()) {
          showNotification('error', 'Vui lòng nhập tóm tắt truyện');
          setIsLoading(false);
          return;
        }

        console.log('📤 Submitting form data:', formData);

        // Gửi request tạo novel
        const response = await fetch('http://localhost:5002/api/novels/create', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify(formData)
        });

        const result = await response.json();
        console.log('📥 Server response:', result);

        if (!response.ok) {
          throw new Error(result.message || 'Lỗi khi tạo truyện');
        }

        // Thành công
        showNotification('success', 'Tạo truyện thành công!');

        // Redirect đến trang thêm chapter sau 2 giây
        setTimeout(() => {
          // TODO: Chuyển sang trang thêm chapter với novel ID
          console.log('Redirecting to add chapter page for novel:', result.novel.id);
          showNotification('info', `Chuyển đến thêm chapter cho "${result.novel.title}"`);
        }, 2000);

        // Reset form
        setFormData({
          title: '',
          alternativeNames: '',
          isSensitive: false,
          author: '',
          artist: '',
          type: 'Truyện dịch',
          translationGroup: 'Hako Translation',
          genres: [],
          summary: '',
          additionalNotes: '',
          status: 'Đang tiến hành'
        });

      } catch (error) {
        console.error('❌ Error creating novel:', error);
        showNotification('error', error.message);
      } finally {
        setIsLoading(false);
      }
    };

    return (
      <div className="p-6">
        {/* Notification */}
        {notification.show && (
          <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg ${notification.type === 'success' ? 'bg-green-600 text-white' :
              notification.type === 'error' ? 'bg-red-600 text-white' :
                'bg-blue-600 text-white'
            }`}>
            {notification.type === 'success' ? <CheckCircle className="w-5 h-5" /> :
              notification.type === 'error' ? <XCircle className="w-5 h-5" /> :
                <Loader className="w-5 h-5 animate-spin" />}
            <span>{notification.message}</span>
          </div>
        )}

        <div className="bg-slate-800 rounded-lg shadow border border-slate-700 p-6">
          <h2 className="text-2xl font-bold mb-6 text-white">Thêm Truyện Mới</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Tiêu đề */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Tiêu đề <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full p-3 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
                placeholder="Nhập tiêu đề truyện"
                required
              />
            </div>

            {/* Tên khác */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Tên khác</label>
              <input
                type="text"
                name="alternativeNames"
                value={formData.alternativeNames}
                onChange={handleInputChange}
                className="w-full p-3 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
                placeholder="Ngăn cách nhiều tên bằng dấu chấm phẩy ;"
              />
            </div>

            {/* Nội dung nhạy cảm */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="sensitive"
                name="isSensitive"
                checked={formData.isSensitive}
                onChange={handleInputChange}
                className="w-4 h-4 text-red-600 bg-slate-700 border-slate-600 rounded focus:ring-red-500"
              />
              <label htmlFor="sensitive" className="text-sm font-medium text-gray-300">
                Nội dung nhạy cảm?
              </label>
            </div>

            {/* Tác giả */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Tác giả <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleInputChange}
                className="w-full p-3 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
                placeholder="Nhập tên tác giả"
                required
              />
            </div>

            {/* Họa sĩ */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Họa sĩ</label>
              <input
                type="text"
                name="artist"
                value={formData.artist}
                onChange={handleInputChange}
                className="w-full p-3 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
                placeholder="Nhập tên họa sĩ (nếu có)"
              />
            </div>

            {/* Loại truyện */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Loại truyện <span className="text-red-400">*</span>
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="w-full p-3 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
              >
                <option>Truyện dịch</option>
                <option>Truyện gốc</option>
              </select>
            </div>

            {/* Nhóm dịch */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Nhóm dịch <span className="text-red-400">*</span>
              </label>
              <select
                name="translationGroup"
                value={formData.translationGroup}
                onChange={handleInputChange}
                className="w-full p-3 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
              >
                <option>Hako Translation</option>
                <option>NovelHub Team</option>
                <option>Other Team</option>
              </select>
            </div>

            {/* Thể loại */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Thể loại <span className="text-red-400">*</span>
              </label>
              <div className="border border-slate-600 bg-slate-700 rounded-lg p-3 h-32 overflow-y-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {genresList.map((genre) => (
                    <label key={genre} className="flex items-center gap-2 text-sm text-gray-300">
                      <input
                        type="checkbox"
                        checked={formData.genres.includes(genre)}
                        onChange={() => handleGenreChange(genre)}
                        className="w-4 h-4 text-red-600 bg-slate-700 border-slate-600 rounded focus:ring-red-500"
                      />
                      <span>{genre}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="mt-1 text-sm text-gray-400">
                Đã chọn: {formData.genres.length} thể loại
              </div>
            </div>

            {/* Tóm tắt */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Tóm tắt <span className="text-red-400">*</span>
              </label>
              <div className="border border-slate-600 bg-slate-700 rounded-lg">
                <textarea
                  name="summary"
                  value={formData.summary}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-transparent text-white rounded-lg h-48 focus:outline-none resize-none"
                  placeholder="Nhập tóm tắt truyện..."
                  required
                ></textarea>
                <div className="flex justify-between items-center p-3 border-t border-slate-600 text-sm text-gray-400">
                  <span>Tóm tắt</span>
                  <span>{formData.summary.length} ký tự</span>
                </div>
              </div>
            </div>

            {/* Chú thích thêm */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Chú thích thêm</label>
              <div className="border border-slate-600 bg-slate-700 rounded-lg">
                <textarea
                  name="additionalNotes"
                  value={formData.additionalNotes}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-transparent text-white rounded-lg h-32 focus:outline-none resize-none"
                  placeholder="Thêm ghi chú hoặc thông tin khác (tùy chọn)"
                ></textarea>
                <div className="flex justify-between items-center p-3 border-t border-slate-600 text-sm text-gray-400">
                  <span>Ghi chú</span>
                  <span>{formData.additionalNotes.length} ký tự</span>
                </div>
              </div>
            </div>

            {/* Tình trạng dịch */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Tình trạng dịch <span className="text-red-400">*</span>
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full p-3 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
              >
                <option>Đang tiến hành</option>
                <option>Hoàn thành</option>
                <option>Tạm dừng</option>
                <option>Ngừng dịch</option>
              </select>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    Đang tạo...
                  </>
                ) : (
                  'Thêm truyện'
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveRoute('home')}
                className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors font-medium"
              >
                Quay lại
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Thêm component này vào Dashboard.jsx, đặt trước StoriesPage

  const EditStoryPage = ({ novel, onBack }) => {
    // State cho form data
    const [formData, setFormData] = useState({
      title: '',
      alternativeNames: '',
      isSensitive: false,
      author: '',
      artist: '',
      type: 'Truyện dịch',
      translationGroup: 'Hako Translation',
      genres: [],
      summary: '',
      additionalNotes: '',
      status: 'Đang tiến hành'
    });

    // State cho UI
    const [isLoading, setIsLoading] = useState(false);
    const [dataLoading, setDataLoading] = useState(true);

    // Danh sách thể loại
    const genresList = ['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'School Life', 'Sci-fi', 'Slice of Life', 'Supernatural'];

    // Load dữ liệu novel khi component mount
    useEffect(() => {
      if (novel) {
        // Map dữ liệu từ novel sang form
        setFormData({
          title: novel.title || '',
          alternativeNames: novel.alternative_names ? novel.alternative_names.join(';') : '',
          isSensitive: novel.mature_content || false,
          author: novel.author?.name || '',
          artist: novel.artist?.name || '',
          type: novel.type === 'translation' ? 'Truyện dịch' : 'Truyện gốc',
          translationGroup: novel.translation_group || 'Hako Translation',
          genres: novel.genres || [],
          summary: novel.summary || '',
          additionalNotes: novel.additional_notes || '',
          status: mapEnglishStatusToVietnamese(novel.status)
        });
        setDataLoading(false);
      }
    }, [novel]);

    // Helper function để map status từ English sang Vietnamese
    const mapEnglishStatusToVietnamese = (englishStatus) => {
      const statusMap = {
        'ongoing': 'Đang tiến hành',
        'completed': 'Hoàn thành',
        'hiatus': 'Tạm dừng',
        'dropped': 'Ngừng dịch'
      };
      return statusMap[englishStatus] || 'Đang tiến hành';
    };

    // Handle input changes
    const handleInputChange = (e) => {
      const { name, value, type, checked } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    };

    // Handle genre checkbox changes
    const handleGenreChange = (genre) => {
      setFormData(prev => ({
        ...prev,
        genres: prev.genres.includes(genre)
          ? prev.genres.filter(g => g !== genre)
          : [...prev.genres, genre]
      }));
    };

    // Handle form submission
    const handleSubmit = async (e) => {
      e.preventDefault();
      setIsLoading(true);

      try {
        // Validation
        if (!formData.title.trim()) {
          showNotification('error', 'Vui lòng nhập tiêu đề truyện');
          setIsLoading(false);
          return;
        }

        if (!formData.author.trim()) {
          showNotification('error', 'Vui lòng nhập tên tác giả');
          setIsLoading(false);
          return;
        }

        if (formData.genres.length === 0) {
          showNotification('error', 'Vui lòng chọn ít nhất một thể loại');
          setIsLoading(false);
          return;
        }

        if (!formData.summary.trim()) {
          showNotification('error', 'Vui lòng nhập tóm tắt truyện');
          setIsLoading(false);
          return;
        }

        console.log('📤 Updating novel:', novel._id, formData);

        // Gửi request cập nhật novel
        const response = await fetch(`http://localhost:5002/api/novels/${novel._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify(formData)
        });

        const result = await response.json();
        console.log('📥 Server response:', result);

        if (!response.ok) {
          throw new Error(result.message || 'Lỗi khi cập nhật truyện');
        }

        // Thành công
        showNotification('success', 'Cập nhật truyện thành công!');

        // Quay lại danh sách sau 1.5 giây
        setTimeout(() => {
          onBack();
        }, 1500);

      } catch (error) {
        console.error('❌ Error updating novel:', error);
        showNotification('error', error.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (dataLoading) {
      return (
        <div className="p-6">
          <div className="flex justify-center items-center h-64">
            <Loader className="w-8 h-8 animate-spin text-blue-400" />
          </div>
        </div>
      );
    }

    return (
      <div className="p-6">
        <div className="bg-slate-800 rounded-lg shadow border border-slate-700 p-6">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={onBack}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-bold text-white">Chỉnh sửa truyện: {novel.title}</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Tiêu đề */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Tiêu đề <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full p-3 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
                placeholder="Nhập tiêu đề truyện"
                required
              />
            </div>

            {/* Tên khác */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Tên khác</label>
              <input
                type="text"
                name="alternativeNames"
                value={formData.alternativeNames}
                onChange={handleInputChange}
                className="w-full p-3 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
                placeholder="Ngăn cách nhiều tên bằng dấu chấm phẩy ;"
              />
            </div>

            {/* Nội dung nhạy cảm */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="sensitive"
                name="isSensitive"
                checked={formData.isSensitive}
                onChange={handleInputChange}
                className="w-4 h-4 text-red-600 bg-slate-700 border-slate-600 rounded focus:ring-red-500"
              />
              <label htmlFor="sensitive" className="text-sm font-medium text-gray-300">
                Nội dung nhạy cảm?
              </label>
            </div>

            {/* Tác giả */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Tác giả <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleInputChange}
                className="w-full p-3 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
                placeholder="Nhập tên tác giả"
                required
              />
            </div>

            {/* Họa sĩ */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Họa sĩ</label>
              <input
                type="text"
                name="artist"
                value={formData.artist}
                onChange={handleInputChange}
                className="w-full p-3 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
                placeholder="Nhập tên họa sĩ (nếu có)"
              />
            </div>

            {/* Loại truyện */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Loại truyện <span className="text-red-400">*</span>
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="w-full p-3 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
              >
                <option>Truyện dịch</option>
                <option>Truyện gốc</option>
              </select>
            </div>

            {/* Nhóm dịch */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Nhóm dịch <span className="text-red-400">*</span>
              </label>
              <select
                name="translationGroup"
                value={formData.translationGroup}
                onChange={handleInputChange}
                className="w-full p-3 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
              >
                <option>Hako Translation</option>
                <option>NovelHub Team</option>
                <option>Other Team</option>
              </select>
            </div>

            {/* Thể loại */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Thể loại <span className="text-red-400">*</span>
              </label>
              <div className="border border-slate-600 bg-slate-700 rounded-lg p-3 h-32 overflow-y-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {genresList.map((genre) => (
                    <label key={genre} className="flex items-center gap-2 text-sm text-gray-300">
                      <input
                        type="checkbox"
                        checked={formData.genres.includes(genre)}
                        onChange={() => handleGenreChange(genre)}
                        className="w-4 h-4 text-red-600 bg-slate-700 border-slate-600 rounded focus:ring-red-500"
                      />
                      <span>{genre}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="mt-1 text-sm text-gray-400">
                Đã chọn: {formData.genres.length} thể loại
              </div>
            </div>

            {/* Tóm tắt */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Tóm tắt <span className="text-red-400">*</span>
              </label>
              <div className="border border-slate-600 bg-slate-700 rounded-lg">
                <textarea
                  name="summary"
                  value={formData.summary}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-transparent text-white rounded-lg h-48 focus:outline-none resize-none"
                  placeholder="Nhập tóm tắt truyện..."
                  required
                ></textarea>
                <div className="flex justify-between items-center p-3 border-t border-slate-600 text-sm text-gray-400">
                  <span>Tóm tắt</span>
                  <span>{formData.summary.length} ký tự</span>
                </div>
              </div>
            </div>

            {/* Chú thích thêm */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">Chú thích thêm</label>
              <div className="border border-slate-600 bg-slate-700 rounded-lg">
                <textarea
                  name="additionalNotes"
                  value={formData.additionalNotes}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-transparent text-white rounded-lg h-32 focus:outline-none resize-none"
                  placeholder="Thêm ghi chú hoặc thông tin khác (tùy chọn)"
                ></textarea>
                <div className="flex justify-between items-center p-3 border-t border-slate-600 text-sm text-gray-400">
                  <span>Ghi chú</span>
                  <span>{formData.additionalNotes.length} ký tự</span>
                </div>
              </div>
            </div>

            {/* Tình trạng dịch */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-300">
                Tình trạng dịch <span className="text-red-400">*</span>
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full p-3 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
              >
                <option>Đang tiến hành</option>
                <option>Hoàn thành</option>
                <option>Tạm dừng</option>
                <option>Ngừng dịch</option>
              </select>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    Đang cập nhật...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Cập nhật truyện
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onBack}
                disabled={isLoading}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors font-medium disabled:opacity-50"
              >
                Hủy bỏ
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

const StoriesPage = () => {
  const [novels, setNovels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [pagination, setPagination] = useState({
    current_page: 1,
    per_page: 20,
    total: 0,
    total_pages: 0
  });
  const [editingNovel, setEditingNovel] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ show: false, novel: null });

  // Fetch novels từ API - CHỈ LẤY NOVELS CỦA USER HIỆN TẠI
  const fetchNovels = async (page = 1, search = '', status = 'all') => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '20',
        ...(search && { search }),
        ...(status !== 'all' && { status })
      });

      // ĐỔI URL từ /api/novels sang /api/novels/my để chỉ lấy novels của user hiện tại
      const response = await fetch(`http://localhost:5002/api/novels/my?${params}`, {
        credentials: 'include'
      });

      const data = await response.json();
      console.log('📚 My novels response:', data);

      if (data.success) {
        setNovels(data.novels);
        setPagination(data.pagination);
        
        // Nếu không có novels, hiển thị thông báo thân thiện
        if (data.novels.length === 0 && page === 1 && !search) {
          showNotification('info', 'Bạn chưa có truyện nào. Hãy thêm truyện đầu tiên!');
        }
      } else {
        showNotification('error', data.message || 'Lỗi khi tải danh sách truyện của bạn');
      }
    } catch (error) {
      console.error('Error fetching my novels:', error);
      showNotification('error', 'Lỗi kết nối server');
    } finally {
      setLoading(false);
    }
  };

  // Load data khi component mount
  useEffect(() => {
    fetchNovels();
  }, []);

  // Handle search
  const handleSearch = () => {
    fetchNovels(1, searchTerm, statusFilter);
  };

  // Handle delete novel
  const handleDeleteNovel = async (novel) => {
    try {
      const response = await fetch(`http://localhost:5002/api/novels/${novel._id}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      const data = await response.json();

      if (data.success) {
        showNotification('success', data.message);
        fetchNovels(pagination.current_page, searchTerm, statusFilter); // Refresh list
      } else {
        showNotification('error', data.message || 'Lỗi khi xóa truyện');
      }
    } catch (error) {
      console.error('Error deleting novel:', error);
      showNotification('error', 'Lỗi kết nối server');
    } finally {
      setDeleteModal({ show: false, novel: null });
    }
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  // Format status
  const getStatusBadge = (status) => {
    const statusConfig = {
      'ongoing': { label: 'Đang tiến hành', class: 'bg-green-600 text-green-100' },
      'completed': { label: 'Hoàn thành', class: 'bg-blue-600 text-blue-100' },
      'hiatus': { label: 'Tạm dừng', class: 'bg-yellow-600 text-yellow-100' },
      'dropped': { label: 'Ngừng dịch', class: 'bg-red-600 text-red-100' }
    };

    const config = statusConfig[status] || { label: status, class: 'bg-gray-600 text-gray-100' };
    return (
      <span className={`px-2 py-1 rounded text-sm ${config.class}`}>
        {config.label}
      </span>
    );
  };

  // Format genres
  const formatGenres = (genres) => {
    if (!genres || genres.length === 0) return <span className="text-gray-400">Chưa có</span>;

    return (
      <div className="flex flex-wrap gap-1">
        {genres.slice(0, 2).map((genre, index) => (
          <span key={index} className="bg-blue-600 text-blue-100 px-2 py-1 rounded text-xs">
            {genre}
          </span>
        ))}
        {genres.length > 2 && (
          <span className="bg-gray-600 text-gray-100 px-2 py-1 rounded text-xs">
            +{genres.length - 2}
          </span>
        )}
      </div>
    );
  };

  // Nếu đang chỉnh sửa, hiển thị EditStoryPage
  if (editingNovel) {
    return (
      <EditStoryPage
        novel={editingNovel}
        onBack={() => {
          setEditingNovel(null);
          fetchNovels(); // Refresh danh sách sau khi chỉnh sửa
        }}
      />
    );
  }

  return (
    <div className="p-6">
      {/* Delete Confirmation Modal */}
      {deleteModal.show && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-slate-800 rounded-lg p-6 max-w-md w-full mx-4 border border-slate-700">
            <h3 className="text-xl font-bold text-white mb-4">Xác nhận xóa</h3>
            <p className="text-gray-300 mb-6">
              Bạn có chắc chắn muốn xóa truyện <span className="font-semibold text-white">"{deleteModal.novel?.title}"</span>?
              <br />
              <span className="text-red-400 text-sm">Hành động này không thể hoàn tác!</span>
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => handleDeleteNovel(deleteModal.novel)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Xóa
              </button>
              <button
                onClick={() => setDeleteModal({ show: false, novel: null })}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-slate-800 rounded-lg shadow border border-slate-700 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Truyện của tôi</h2>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Tìm kiếm trong truyện của bạn..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="p-2 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
            />
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                fetchNovels(1, searchTerm, e.target.value);
              }}
              className="p-2 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="ongoing">Đang tiến hành</option>
              <option value="completed">Hoàn thành</option>
              <option value="hiatus">Tạm dừng</option>
              <option value="dropped">Ngừng dịch</option>
            </select>
            <button
              onClick={handleSearch}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              Tìm kiếm
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader className="w-8 h-8 animate-spin text-blue-400" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="bg-slate-700 border-b border-slate-600">
                  <th className="p-3 text-left text-gray-300">Tên truyện</th>
                  <th className="p-3 text-left text-gray-300">Thể loại</th>
                  <th className="p-3 text-left text-gray-300">Trạng thái</th>
                  <th className="p-3 text-left text-gray-300">Ngày tạo</th>
                  <th className="p-3 text-left text-gray-300">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {novels.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-8 text-center">
                      <div className="text-gray-400">
                        {searchTerm ? (
                          <div>
                            <Search className="w-12 h-12 mx-auto mb-4 text-gray-500" />
                            <p>Không tìm thấy truyện nào với từ khóa "{searchTerm}"</p>
                          </div>
                        ) : (
                          <div>
                            <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-500" />
                            <p className="mb-2">Bạn chưa có truyện nào</p>
                            <button
                              onClick={() => setActiveRoute('add-story')}
                              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors inline-flex items-center gap-2"
                            >
                              <Plus className="w-4 h-4" />
                              Thêm truyện đầu tiên
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ) : (
                  novels.map((novel) => (
                    <tr key={novel._id} className="border-b border-slate-700 hover:bg-slate-700">
                      <td className="p-3">
                        <div className="text-white font-medium">{novel.title}</div>
                        {novel.author && (
                          <div className="text-sm text-gray-400">Tác giả: {novel.author.name}</div>
                        )}
                        {novel.summary && (
                          <div className="text-xs text-gray-500 mt-1 truncate max-w-xs">
                            {novel.summary.substring(0, 100)}...
                          </div>
                        )}
                      </td>
                      <td className="p-3">
                        {formatGenres(novel.genres)}
                        {novel.mature_content && (
                          <span className="bg-red-600 text-red-100 px-2 py-1 rounded text-xs ml-1">
                            Mature
                          </span>
                        )}
                      </td>
                      <td className="p-3">
                        {getStatusBadge(novel.status)}
                      </td>
                      <td className="p-3 text-gray-300">
                        {formatDate(novel.created_at)}
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setEditingNovel(novel)}
                            className="text-blue-400 hover:text-blue-300 flex items-center gap-1 px-2 py-1 rounded hover:bg-slate-600 transition-colors"
                            title="Chỉnh sửa truyện"
                          >
                            <Edit className="w-4 h-4" />
                            Sửa
                          </button>
                          <button
                            onClick={() => setDeleteModal({ show: true, novel })}
                            className="text-red-400 hover:text-red-300 flex items-center gap-1 px-2 py-1 rounded hover:bg-slate-600 transition-colors"
                            title="Xóa truyện"
                          >
                            <Trash2 className="w-4 h-4" />
                            Xóa
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {pagination.total_pages > 1 && (
          <div className="flex justify-between items-center mt-6">
            <div className="text-sm text-gray-400">
              Trang {pagination.current_page} / {pagination.total_pages}
              (Tổng: {pagination.total} truyện)
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => fetchNovels(pagination.current_page - 1, searchTerm, statusFilter)}
                disabled={pagination.current_page <= 1}
                className="px-3 py-1 bg-slate-700 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-600"
              >
                Trước
              </button>
              <button
                onClick={() => fetchNovels(pagination.current_page + 1, searchTerm, statusFilter)}
                disabled={pagination.current_page >= pagination.total_pages}
                className="px-3 py-1 bg-slate-700 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-600"
              >
                Sau
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

  const AIToolsPage = () => (
    <div className="p-6">
      <div className="bg-slate-800 rounded-lg shadow border border-slate-700 p-6">
        <h2 className="text-2xl font-bold mb-6 text-white">Công cụ AI Dịch</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-slate-600 bg-slate-700 rounded-lg p-4">
            <h3 className="font-semibold mb-2 text-white">Dịch văn bản</h3>
            <textarea className="w-full p-2 border border-slate-600 bg-slate-600 text-white rounded h-32 focus:border-red-500 focus:outline-none" placeholder="Nhập văn bản cần dịch..."></textarea>
            <button className="mt-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors">Dịch ngay</button>
          </div>
          <div className="border border-slate-600 bg-slate-700 rounded-lg p-4">
            <h3 className="font-semibold mb-2 text-white">Kết quả dịch</h3>
            <div className="w-full p-2 border border-slate-600 bg-slate-600 rounded h-32 text-gray-400">
              Kết quả dịch sẽ hiển thị ở đây...
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const CreatePage = () => (
    <div className="p-6">
      <div className="bg-slate-800 rounded-lg shadow border border-slate-700 p-6">
        <h2 className="text-2xl font-bold mb-6 text-white">Sáng tác truyện</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Tiêu đề chương</label>
            <input type="text" className="w-full p-2 border border-slate-600 bg-slate-700 text-white rounded-lg focus:border-red-500 focus:outline-none" placeholder="Nhập tiêu đề chương..." />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Nội dung</label>
            <textarea className="w-full p-2 border border-slate-600 bg-slate-700 text-white rounded-lg h-64 focus:border-red-500 focus:outline-none" placeholder="Viết nội dung chương..."></textarea>
          </div>
          <div className="flex gap-2">
            <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">Lưu bản thảo</button>
            <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors">Xuất bản</button>
          </div>
        </div>
      </div>
    </div>
  );

  const DiscussionsPage = () => (
    <div className="p-6">
      <div className="bg-slate-800 rounded-lg shadow border border-slate-700 p-6">
        <h2 className="text-2xl font-bold mb-6 text-white">Thảo luận</h2>
        <div className="space-y-4">
          <div className="border border-slate-600 bg-slate-700 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-gray-300" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Test5</h4>
                <p className="text-sm text-gray-400">3 giờ trước</p>
              </div>
            </div>
            <p className="text-gray-200">Bí mật của Phù Thủy Tinh Lăng</p>
            <p className="text-sm text-gray-400 mt-1">Đang tiến hành • Lỗi bạt</p>
          </div>
        </div>
      </div>
    </div>
  );

  const FinancePage = () => (
    <div className="p-6">
      <div className="bg-slate-800 rounded-lg shadow border border-slate-700 p-6">
        <h2 className="text-2xl font-bold mb-6 text-white">Quản lý tài chính</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-700 border border-slate-600 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-yellow-400">Doanh thu tháng</h3>
            <p className="text-2xl font-bold text-yellow-300">$1,234</p>
          </div>
          <div className="bg-slate-700 border border-slate-600 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-400">Chi phí</h3>
            <p className="text-2xl font-bold text-blue-300">$456</p>
          </div>
          <div className="bg-slate-700 border border-slate-600 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-green-400">Lợi nhuận</h3>
            <p className="text-2xl font-bold text-green-300">$778</p>
          </div>
        </div>
      </div>
    </div>
  );

  const GroupsPage = () => (
    <div className="p-6">
      <div className="bg-slate-800 rounded-lg shadow border border-slate-700 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Nhóm dịch</h2>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">Tạo nhóm mới</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="border border-slate-600 bg-slate-700 rounded-lg p-4">
            <h3 className="font-semibold mb-2 text-white">NovelHub Team</h3>
            <p className="text-sm text-gray-400 mb-2">15 thành viên</p>
            <p className="text-sm text-gray-300">Nhóm dịch chuyên nghiệp với kinh nghiệm nhiều năm</p>
            <button className="mt-2 text-red-400 hover:text-red-300">Xem chi tiết</button>
          </div>
        </div>
      </div>
    </div>
  );

  // Function để render component theo route
  const renderPage = () => {
    switch (activeRoute) {
      case 'home':
        return <HomePage />;
      case 'add-story':
        return <AddStoryPage />;
      case 'stories':
        return <StoriesPage />;
      case 'ai-tools':
        return <AIToolsPage />;
      case 'create':
        return <CreatePage />;
      case 'discussions':
        return <DiscussionsPage />;
      case 'finance':
        return <FinancePage />;
      case 'groups':
        return <GroupsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Notification */}
      {notification.show && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg ${notification.type === 'success' ? 'bg-green-600 text-white' :
            notification.type === 'error' ? 'bg-red-600 text-white' :
              'bg-blue-600 text-white'
          }`}>
          {notification.type === 'success' ? <CheckCircle className="w-5 h-5" /> :
            notification.type === 'error' ? <XCircle className="w-5 h-5" /> :
              <Loader className="w-5 h-5 animate-spin" />}
          <span>{notification.message}</span>
        </div>
      )}
      {/* Layout chính */}
      <div className="flex">
        {/* Sidebar Navigation */}
        <div className="w-64 bg-slate-800 shadow-lg min-h-screen border-r border-slate-700">
          <div className="p-4">
            <h1 className="text-xl font-bold text-white">Bảng điều khiển</h1>
          </div>
          <nav className="mt-4">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveRoute(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-slate-700 transition-colors ${activeRoute === item.id
                      ? 'bg-red-600 text-white border-r-2 border-red-500'
                      : 'text-gray-300 hover:text-white'
                    }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-slate-900">
          {renderPage()}
        </div>
      </div>
    </div>
  );
};

export default DashboardRouter;