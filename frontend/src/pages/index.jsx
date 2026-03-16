import React from 'react';
import AppLayout from '../components/AppLayout';
import StoryCard from '../components/MainContent/StoryCard';
import PopularStories from '../components/MainContent/PopularStories';

const App = () => {
  // Dữ liệu mẫu
  const stories = [
    {
      title: "Đã thi rơi, người thi hẹo",
      coverImage: "https://via.placeholder.com/128x192/4f46e5/ffffff?text=Cover",
      status: "ĐANG TIẾN HÀNH",
      tags: [
        { name: "English Novel", color: "blue" },
        { name: "Mature", color: "red" },
        { name: "School", color: "green" },
        { name: "Fantasy", color: "purple" },
        { name: "Super Power", color: "gray" },
        { name: "18+", color: "yellow" }
      ],
      description: [
        "Sau một đơn đánh định mệnh, một hồn đá vô tình có nhân thức và bắt đầu cuộc hành trình thực hiện sứ mệnh lớn lao là chạm cổ.",
        "Tuy nhiên, hệ thống quản mất không đôi các thông số của nó theo hệ [Chỉ số] thành các giá trị tương ứng [Str, Int, Dex]"
      ],
      chapters: [
        { title: "Chương 1 – [Đá Lăn Lộc] cốc bằm rău", time: "3 giờ trước" }
      ]
    },
    // Thêm các truyện khác ở đây
  ];

  const popularStories = [
    {
      title: "Bí mật của Phù Thủy Tình Lãng",
      image: "https://via.placeholder.com/64x80/4f46e5/ffffff?text=1",
      status: "Đang tiến hành",
      lastChapter: "Lời bạt"
    },
    // Thêm các truyện phổ biến khác ở đây
  ];

  return (
    <AppLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - MỚI CẬP NHẬT */}
        <div className="lg:col-span-2">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center">
              MỚI CẬP NHẬT
              <svg className="ml-2 w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
              </svg>
            </h2>
          </div>

          {stories.map((story, index) => (
            <StoryCard key={index} story={story} />
          ))}
        </div>

        {/* Right Column - NỔI BẬT */}
        <div className="lg:col-span-1">
          <PopularStories stories={popularStories} />
          
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center">
              Đọc gần đây
              <svg className="ml-2 w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
              </svg>
            </h2>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default App;