const express = require('express');
const router = express.Router();
const Novel = require('../models/Novel'); // Đường dẫn đến model Novel

// Helper function để tạo slug từ title
const createSlug = (title) => {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Bỏ dấu tiếng Việt
    .replace(/[^a-z0-9\s-]/g, '') // Chỉ giữ chữ, số, space, dấu gạch
    .replace(/\s+/g, '-') // Thay space bằng dấu gạch
    .replace(/-+/g, '-') // Gộp nhiều dấu gạch thành 1
    .trim('-'); // Bỏ dấu gạch đầu cuối
};

// Helper function để map frontend data sang backend schema
const mapFormDataToSchema = (formData) => {
  return {
    title: formData.title.trim(),
    slug: createSlug(formData.title),
    alternative_names: formData.alternativeNames ?
      formData.alternativeNames.split(';').map(name => name.trim()).filter(name => name) : [],

    // Author info
    author: {
      name: formData.author.trim(),
      pen_name: formData.author.trim() // Có thể tách riêng sau
    },

    // Artist info (nếu có)
    artist: formData.artist ? {
      name: formData.artist.trim(),
      pen_name: formData.artist.trim()
    } : undefined,

    // Translation info
    type: formData.type === 'Truyện dịch' ? 'translation' : 'original',
    translation_group: formData.translationGroup,
    translation_status: mapVietnameseStatus(formData.status),

    // Content
    summary: formData.summary.trim(),
    additional_notes: formData.additionalNotes?.trim() || '',

    // Settings
    mature_content: formData.isSensitive || false,
    genres: formData.genres || [],

    // Status
    publication_status: 'draft', // Mặc định là draft
    status: mapVietnameseStatus(formData.status),

    // Default values
    target_language: 'vi',
    original_language: formData.type === 'Truyện dịch' ? 'en' : 'vi',
    allow_comments: true,
    is_featured: false
  };
};

// Helper function để map status tiếng Việt sang English
const mapVietnameseStatus = (vietnameseStatus) => {
  const statusMap = {
    'Đang tiến hành': 'ongoing',
    'Hoàn thành': 'completed',
    'Tạm dừng': 'hiatus',
    'Ngừng dịch': 'dropped'
  };
  return statusMap[vietnameseStatus] || 'ongoing';
};

// Middleware kiểm tra đăng nhập với session
const requireAuth = (req, res, next) => {
  console.log('🔐 Checking session:', req.session);
  
  if (!req.session || !req.session.user || !req.session.user.id) {
    return res.status(401).json({
      success: false,
      message: 'Bạn cần đăng nhập để thực hiện hành động này'
    });
  }
  
  console.log('✅ User authenticated:', req.session.user.pen_name || req.session.user.username);
  next();
};

// Middleware kiểm tra quyền sở hữu novel với session
const requireOwnership = async (req, res, next) => {
  try {
    const novel = await Novel.findById(req.params.id);
    
    if (!novel) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy truyện'
      });
    }

    // Kiểm tra xem user có phải là người tạo không
    console.log('🔍 Checking ownership:', {
      novel_creator: novel.created_by.toString(),
      current_user: req.session.user.id
    });

    if (novel.created_by.toString() !== req.session.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền chỉnh sửa truyện này'
      });
    }

    console.log('✅ User owns this novel');
    // Lưu novel vào req để dùng trong route handler
    req.novel = novel;
    next();
  } catch (error) {
    console.error('❌ Error checking ownership:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
};

// ========== ROUTES ==========

// POST /api/novels/create - Tạo novel mới
router.post('/create', async (req, res) => {
  try {
    console.log('📥 Received novel creation request:', req.body);

    // Validation cơ bản
    const { title, author, summary, genres } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Tiêu đề truyện là bắt buộc'
      });
    }

    if (!author || !author.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Tên tác giả là bắt buộc'
      });
    }

    if (!summary || !summary.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Tóm tắt truyện là bắt buộc'
      });
    }

    if (!genres || genres.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng chọn ít nhất một thể loại'
      });
    }

    // Kiểm tra đăng nhập
    if (!req.session || !req.session.user || !req.session.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Bạn cần đăng nhập để tạo truyện'
      });
    }

    // Map dữ liệu từ frontend sang schema
    const novelData = mapFormDataToSchema(req.body);
    novelData.created_by = req.session.user.id;
    console.log('📄 Mapped novel data:', novelData);

    // Kiểm tra slug đã tồn tại chưa
    const existingNovel = await Novel.findOne({ slug: novelData.slug });
    if (existingNovel) {
      // Tự động thêm số vào slug
      let counter = 1;
      let newSlug = `${novelData.slug}-${counter}`;

      while (await Novel.findOne({ slug: newSlug })) {
        counter++;
        newSlug = `${novelData.slug}-${counter}`;
      }

      novelData.slug = newSlug;
      console.log('🔄 Updated slug to avoid duplication:', newSlug);
    }

    // Tạo novel mới
    const novel = new Novel(novelData);
    await novel.save();
    await novel.populate('created_by', 'pen_name username email');
    console.log('✅ Novel created successfully:', novel._id);

    // Trả về response thành công
    res.status(201).json({
      success: true,
      message: 'Tạo truyện thành công!',
      novel: {
        id: novel._id,
        title: novel.title,
        slug: novel.slug,
        author: novel.author.name,
        genres: novel.genres,
        status: novel.status,
        created_at: novel.created_at,
        creator_pen_name: novel.created_by ? novel.created_by.pen_name : null
      }
    });

  } catch (error) {
    console.error('❌ Error creating novel:', error);

    // Handle MongoDB validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu không hợp lệ',
        errors: errors
      });
    }

    // Handle duplicate key errors
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Truyện với tiêu đề này đã tồn tại'
      });
    }

    // Generic server error
    res.status(500).json({
      success: false,
      message: 'Lỗi server khi tạo truyện',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

// GET /api/novels/stats/dashboard - Thống kê cho dashboard (SPECIFIC ROUTE TRƯỚC)
router.get('/stats/dashboard', async (req, res) => {
  try {
    const [novelCount, chapterCount] = await Promise.all([
      Novel.countDocuments(),
      require('../models/Chapter').countDocuments()
    ]);

    const totalWords = await Novel.aggregate([
      { $group: { _id: null, totalWords: { $sum: '$total_words' } } }
    ]);

    res.json({
      success: true,
      stats: {
        novels: novelCount,
        chapters: chapterCount,
        words: totalWords[0]?.totalWords || 0
      }
    });

  } catch (error) {
    console.error('❌ Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy thống kê'
    });
  }
});

// Thêm route mới để lấy novels của user hiện tại
// GET /api/novels/my - Lấy danh sách novels của user hiện tại
router.get('/my', requireAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20, search, status, genre } = req.query;
    const skip = (page - 1) * limit;

    // Build query - chỉ lấy novels của user hiện tại
    let query = { created_by: req.session.user.id };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { 'author.name': { $regex: search, $options: 'i' } }
      ];
      // Đảm bảo vẫn filter theo created_by
      query = { $and: [{ created_by: req.session.user.id }, { $or: query.$or }] };
    }

    if (status && status !== 'all') {
      query.status = status;
    }

    if (genre && genre !== 'all') {
      query.genres = genre;
    }

    console.log('🔍 My novels query:', query);

    const novels = await Novel.find(query)
      .sort({ created_at: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('created_by', 'pen_name username')
      .select('title slug author artist genres status publication_status type mature_content created_at updated_at views favorites created_by translation_group summary');

    const total = await Novel.countDocuments(query);

    console.log(`📚 Found ${novels.length} novels for user ${req.session.user.pen_name}`);

    res.json({
      success: true,
      novels: novels.map(novel => ({
        ...novel.toObject(),
        creator_pen_name: novel.created_by ? novel.created_by.pen_name : null
      })),
      pagination: {
        current_page: parseInt(page),
        per_page: parseInt(limit),
        total,
        total_pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('❌ Error fetching my novels:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy danh sách truyện của bạn'
    });
  }
});

// Sửa lại route GET /api/novels - để public (xem tất cả novels)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 20, search, status, genre } = req.query;
    const skip = (page - 1) * limit;

    // Build query - công khai cho tất cả user
    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { 'author.name': { $regex: search, $options: 'i' } }
      ];
    }

    if (status && status !== 'all') {
      query.status = status;
    }

    if (genre && genre !== 'all') {
      query.genres = genre;
    }

    const novels = await Novel.find(query)
      .sort({ created_at: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('created_by', 'pen_name username')
      .select('title slug author artist genres status publication_status type mature_content created_at updated_at views favorites created_by translation_group summary');

    const total = await Novel.countDocuments(query);

    res.json({
      success: true,
      novels: novels.map(novel => ({
        ...novel.toObject(),
        creator_pen_name: novel.created_by ? novel.created_by.pen_name : null
      })),
      pagination: {
        current_page: parseInt(page),
        per_page: parseInt(limit),
        total,
        total_pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('❌ Error fetching novels:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy danh sách truyện'
    });
  }
});

// GET /api/novels/:slug - Lấy chi tiết novel (DYNAMIC ROUTE CUỐI)
router.get('/:slug', async (req, res) => {
  try {
    const novel = await Novel.findOne({ slug: req.params.slug })
      .populate('created_by', 'pen_name username');

    if (!novel) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy truyện'
      });
    }

    res.json({
      success: true,
      novel: {
        ...novel.toObject(),
        creator_pen_name: novel.created_by ? novel.created_by.pen_name : null
      }
    });

  } catch (error) {
    console.error('❌ Error fetching novel:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy chi tiết truyện'
    });
  }
});

// PUT /api/novels/:id - Cập nhật novel (VỚI MIDDLEWARE BẢO MẬT)
router.put('/:id', requireAuth, requireOwnership, async (req, res) => {
  try {
    const novelData = mapFormDataToSchema(req.body);
    
    // Không update slug nếu đã tồn tại
    delete novelData.slug;

    const novel = await Novel.findByIdAndUpdate(
      req.params.id,
      { ...novelData, updated_at: new Date() },
      { new: true, runValidators: true }
    ).populate('created_by', 'pen_name username');

    res.json({
      success: true,
      message: 'Cập nhật truyện thành công!',
      novel: {
        id: novel._id,
        title: novel.title,
        slug: novel.slug,
        author: novel.author.name,
        genres: novel.genres,
        status: novel.status,
        updated_at: novel.updated_at,
        creator_pen_name: novel.created_by ? novel.created_by.pen_name : null
      }
    });

  } catch (error) {
    console.error('❌ Error updating novel:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu không hợp lệ',
        errors: errors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Lỗi khi cập nhật truyện'
    });
  }
});

router.delete('/:id', requireAuth, requireOwnership, async (req, res) => {
  try {
    const novelId = req.params.id;
    const novelTitle = req.novel.title;

    // Xóa novel
    await Novel.findByIdAndDelete(novelId);

   
    try {
      const Chapter = require('../models/Chapter');
      const deletedChapters = await Chapter.deleteMany({ novel_id: novelId });
      console.log(`🗑️ Deleted ${deletedChapters.deletedCount} chapters for novel: ${novelTitle}`);
    } catch (error) {
      console.log('ℹ️ Chapter model not found or no chapters to delete');
    }

    console.log(`✅ Novel deleted successfully: ${novelTitle} (${novelId})`);

    res.json({
      success: true,
      message: `Xóa truyện "${novelTitle}" thành công!`
    });

  } catch (error) {
    console.error('❌ Error deleting novel:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi xóa truyện'
    });
  }
});

module.exports = router;