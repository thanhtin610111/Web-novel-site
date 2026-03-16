import React from 'react';

import AppLayout from '../components/AppLayout';
import Breadcrumb from '../components/Detail/Breadcrumb';
import ChapterInfo from '../components/Detail/ChapterInfo';
import ChapterContent from '../components/Detail/ChapterContent';
import ChapterList from '../components/Detail/ChapterList';
import RecommendedList from '../components/Detail/RecommendedList';

const ChapterPage = () => {
  // Dữ liệu mẫu
  const breadcrumbItems = [
    { label: "Trang chủ", href: "/" },
    { label: "Đã thi rơi, người thi hẹo", href: "/novel/da-thi-roi-nguoi-thi-heo" },
    { label: "Chương 1", href: null }
  ];

  const chapterContent = [
    "Một cục đá tưởng chừng vô tri vô giác lại bất ngờ sở hữu nhận thức – một điều tưởng chừng phi lý...",
    "Trong thế giới nơi con người phụ thuộc vào hệ thống...",
    "Hệ thống vẫn ghi nhận nó như một sinh vật sống...",
    "“Ta không biết mục đích tồn tại là gì. Nhưng nếu đã thức tỉnh... ta phải sống.”"
  ];

  const chapters = [
    { title: "Chương 1: [Đá Lăn Lộc]", url: "/chapter/1" },
    { title: "Chương 2: Va Chạm Với Chim Non", url: "/chapter/2" },
    { title: "Chương 3: Nhặt được nắp chai", url: "/chapter/3" }
  ];

  const recommendedNovels = [
    { title: "Rebuild World", url: "/novel/rebuild-world" },
    { title: "Seirei Gensouki", url: "/novel/seirei-gensouki" },
    { title: "Everyone Else is a Returnee", url: "/novel/everyone-else-is-a-returnee" }
  ];

  return (
    <AppLayout>
      <Breadcrumb items={breadcrumbItems} />
      
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <ChapterInfo 
            title="Đã thi rơi, người thi hẹo" 
            coverImage="https://via.placeholder.com/64x96/4f46e5/ffffff?text=V"
          />
          
          <ChapterContent 
            title="Chương 1: [Đá Lăn Lộc] cốc bằm rău"
            content={chapterContent}
            prevChapter={null}
            nextChapter={{ label: "Chương tiếp theo", url: "/chapter/2" }}
          />
        </div>

        <aside className="lg:col-span-1 space-y-6">
          <ChapterList chapters={chapters} />
          <RecommendedList novels={recommendedNovels} />
        </aside>
      </div>
    </AppLayout>
  );
};

export default ChapterPage;