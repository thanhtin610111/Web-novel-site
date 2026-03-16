import React from 'react';
import NovelCard from '../components/NovelList/NovelCard';
import NovelFilter from '../components/NovelList/NovelFilter';
import AppLayout from '../components/AppLayout';


const NovelListPage = () => {
  const novels = [
    {
      id: 1,
      title: "Truyện 1: Hành trình kỳ lạ",
      image: "https://via.placeholder.com/300x400/4f46e5/ffffff?text=Truyện+1",
      status: "Đang tiến hành",
      tags: [
        { name: "Fantasy", color: "blue" },
        { name: "Isekai", color: "purple" },
        { name: "18+", color: "yellow" }
      ]
    },
    {
      id: 2,
      title: "Truyện 2: Sát thủ trở về",
      image: "https://via.placeholder.com/300x400/f97316/ffffff?text=Truyện+2",
      status: "Tạm ngừng",
      tags: [
        { name: "Action", color: "red" },
        { name: "Harem", color: "gray" }
      ]
    }
  ];

  return (
    <AppLayout> 
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Danh sách truyện</h1>
      
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {novels.map(novel => (
              <NovelCard key={novel.id} novel={novel} />
            ))}
          </div>
        </div>
        
        <div className="lg:col-span-1 space-y-6">
          <NovelFilter />
        </div>
      </div>
    </div>
    </AppLayout>
  );
};

export default NovelListPage;