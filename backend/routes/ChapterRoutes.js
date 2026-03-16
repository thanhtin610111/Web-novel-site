const express = require('express');
const router = express.Router();
const Chapter = require('../models/Chapter');
const Novel = require('../models/Novel');

// Middleware kiểm tra đăng nhập
const requireAuth = (req, res, next) => {
  if (!req.session.user) {
    return res.status(401).json({ message: 'Bạn chưa đăng nhập' });
  }
  next();
};

// Hàm tạo slug cho chapter
const createChapterSlug = (novelTitle, chapterNumber, chapterTitle) => {
  const baseSlug = `${novelTitle}-chapter-${chapterNumber}-${chapterTitle}`
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
  return baseSlug;
};

// API thêm chapter mới
router.post('/create', requireAuth, async (req, res) => {
  try {
    const {
      novel_id,
      title,
      content,
      author_notes,
      translator_notes,
      status = 'draft',
      is_premium = false,
      price = 0,
      scheduled_publish_at
    } = req.body;

    console.log('📝 Creating new chapter for novel:', novel_id);

    // Validation
    if (!novel_id || !title || !content) {
      return res.status(400).json({ 
        message: 'Vui lòng điền đầy đủ thông tin chapter' 
      });
    }

    // Kiểm tra novel có tồn tại và thuộc về user hiện tại
    const novel = await Novel.findById(novel_id);
    if (!novel) {
      return res.status(404).json({ message: 'Không tìm thấy truyện' });
    }

    if (novel.author.user_id.toString() !== req.session.user.id) {
      return res.status(403).json({ message: 'Bạn không có quyền thêm chapter cho truyện này' });
    }

    // Lấy số thứ tự chapter tiếp theo
    const lastChapter = await Chapter.findOne({ novel_id })
      .sort({ number: -1 });
    const chapterNumber = lastChapter ? lastChapter.number + 1 : 1;

    // Tạo slug
    let slug = createChapterSlug(novel.title, chapterNumber, title);
    let counter = 1;
    
    // Kiểm tra slug trùng lặp
    while (await Chapter.findOne({ slug })) {
      slug = `${createChapterSlug(novel.title, chapterNumber, title)}-${counter}`;
      counter++;
    }

    // Tạo chapter object
    const chapterData = {
      novel_id,
      number: chapterNumber,
      title,
      slug,
      content,
      word_count: 0, // Sẽ được tính tự động trong pre-save
      author_notes: author_notes || '',
      translator_notes: translator_notes || '',
      status,
      is_premium,
      price: is_premium ? price : 0,
      views: 0,
      likes: 0,
      dislikes: 0,
      comments_count: 0,
      created_at: new Date(),
      updated_at: new Date()
    };

    // Xử lý scheduled publish
    if (status === 'scheduled') {
      if (!scheduled_publish_at) {
        return res.status(400).json({ 
          message: 'Vui lòng chọn thời gian xuất bản khi đặt lịch' 
        });
      }
      chapterData.scheduled_publish_at = new Date(scheduled_publish_at);
    }

    // Set published_at nếu status là published
    if (status === 'published') {
      chapterData.published_at = new Date();
    }

    console.log('💾 Saving chapter data:', chapterData);

    // Lưu vào database
    const newChapter = new Chapter(chapterData);
    await newChapter.save();

    console.log('✅ Chapter created successfully:', newChapter._id);

    // Cập nhật thống kê novel nếu chapter được publish
    if (status === 'published') {
      await Novel.findByIdAndUpdate(novel_id, {
        $inc: { total_chapters: 1 },
        last_chapter_update: new Date(),
        updated_at: new Date()
      });

      // Cập nhật thống kê user
      try {
        const User = require('../models/User');
        await User.findByIdAndUpdate(req.session.user.id, {
          $inc: { 'statistics.total_chapters': 1 },
          updated_at: new Date()
        });
      } catch (error) {
        console.error('⚠️ Error updating user statistics:', error);
      }
    }

    res.status(201).json({
      message: 'Thêm chapter thành công!',
      chapter: {
        id: newChapter._id,
        title: newChapter.title,
        slug: newChapter.slug,
        number: newChapter.number,
        status: newChapter.status
      }
    });

  } catch (error) {
    console.error('❌ Error creating chapter:', error);
    res.status(500).json({ 
      message: 'Lỗi server khi tạo chapter',
      error: error.message 
    });
  }
});

// API lấy danh sách chapters của một novel
router.get('/novel/:novelId', requireAuth, async (req, res) => {
  try {
    const { novelId } = req.params;
    
    // Kiểm tra novel có tồn tại và thuộc về user
    const novel = await Novel.findById(novelId);
    if (!novel) {
      return res.status(404).json({ message: 'Không tìm thấy truyện' });
    }

    if (novel.author.user_id.toString() !== req.session.user.id) {
      return res.status(403).json({ message: 'Bạn không có quyền xem chapters của truyện này' });
    }

    // Lấy danh sách chapters
    const chapters = await Chapter.find({ novel_id: novelId })
      .sort({ number: 1 })
      .select('title number status views likes created_at published_at word_count');

    res.json({ 
      novel: {
        id: novel._id,
        title: novel.title,
        total_chapters: novel.total_chapters
      },
      chapters 
    });

  } catch (error) {
    console.error('❌ Error fetching chapters:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// API cập nhật chapter
router.put('/:chapterId', requireAuth, async (req, res) => {
  try {
    const { chapterId } = req.params;
    const updateData = req.body;

    // Tìm chapter
    const chapter = await Chapter.findById(chapterId).populate('novel_id');
    if (!chapter) {
      return res.status(404).json({ message: 'Không tìm thấy chapter' });
    }

    // Kiểm tra quyền
    if (chapter.novel_id.author.user_id.toString() !== req.session.user.id) {
      return res.status(403).json({ message: 'Bạn không có quyền sửa chapter này' });
    }

    // Cập nhật
    Object.assign(chapter, updateData);
    chapter.updated_at = new Date();

    // Xử lý thay đổi status
    if (updateData.status === 'published' && chapter.status !== 'published') {
      chapter.published_at = new Date();
    }

    await chapter.save();

    res.json({ 
      message: 'Cập nhật chapter thành công',
      chapter: {
        id: chapter._id,
        title: chapter.title,
        status: chapter.status
      }
    });

  } catch (error) {
    console.error('❌ Error updating chapter:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// API xóa chapter
router.delete('/:chapterId', requireAuth, async (req, res) => {
  try {
    const { chapterId } = req.params;

    // Tìm chapter
    const chapter = await Chapter.findById(chapterId).populate('novel_id');
    if (!chapter) {
      return res.status(404).json({ message: 'Không tìm thấy chapter' });
    }

    // Kiểm tra quyền
    if (chapter.novel_id.author.user_id.toString() !== req.session.user.id) {
      return res.status(403).json({ message: 'Bạn không có quyền xóa chapter này' });
    }

    // Xóa chapter
    await Chapter.findByIdAndDelete(chapterId);

    // Cập nhật thống kê novel nếu chapter đã được publish
    if (chapter.status === 'published') {
      await Novel.findByIdAndUpdate(chapter.novel_id, {
        $inc: { total_chapters: -1 },
        updated_at: new Date()
      });
    }

    res.json({ message: 'Xóa chapter thành công' });

  } catch (error) {
    console.error('❌ Error deleting chapter:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

module.exports = router;