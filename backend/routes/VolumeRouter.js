const express = require('express');
const router = express.Router();
const Volume = require('../models/Volume');
const Novel = require('../models/Novel');

// Middleware kiểm tra auth (bạn có thể adjust theo hệ thống auth hiện tại)
const requireAuth = (req, res, next) => {
  // Implement theo auth system của bạn
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  next();
};

// GET /api/volumes/:novelId - Lấy tất cả volumes của một novel
router.get('/:novelId', async (req, res) => {
  try {
    const { novelId } = req.params;
    
    const volumes = await Volume.find({ novel_id: novelId })
      .sort({ volume_number: 1 });
    
    res.json(volumes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/volumes - Tạo volume mới
router.post('/', requireAuth, async (req, res) => {
  try {
    const { novel_id, title, description } = req.body;
    
    // Kiểm tra novel tồn tại và user có quyền
    const novel = await Novel.findById(novel_id);
    if (!novel) {
      return res.status(404).json({ error: 'Novel not found' });
    }
    
    // Kiểm tra quyền (chỉ creator hoặc có thể mở rộng)
    if (novel.created_by.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Permission denied' });
    }
    
    // Tìm volume number tiếp theo
    const lastVolume = await Volume.findOne({ novel_id })
      .sort({ volume_number: -1 });
    
    const volume_number = lastVolume ? lastVolume.volume_number + 1 : 1;
    
    const volume = new Volume({
      novel_id,
      volume_number,
      title,
      description
    });
    
    await volume.save();
    res.status(201).json(volume);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT /api/volumes/:id - Cập nhật volume
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;
    
    const volume = await Volume.findById(id).populate({
      path: 'novel_id',
      select: 'created_by'
    });
    
    if (!volume) {
      return res.status(404).json({ error: 'Volume not found' });
    }
    
    // Kiểm tra quyền
    if (volume.novel_id.created_by.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Permission denied' });
    }
    
    const updatedVolume = await Volume.findByIdAndUpdate(
      id,
      { title, description, status, updated_at: Date.now() },
      { new: true }
    );
    
    res.json(updatedVolume);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/volumes/:id - Xóa volume (cẩn thận với chapters)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    
    const volume = await Volume.findById(id).populate({
      path: 'novel_id',
      select: 'created_by'
    });
    
    if (!volume) {
      return res.status(404).json({ error: 'Volume not found' });
    }
    
    // Kiểm tra quyền
    if (volume.novel_id.created_by.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Permission denied' });
    }
    
    // Kiểm tra có chapters không
    const Chapter = require('../models/Chapter');
    const chapterCount = await Chapter.countDocuments({ volume_id: id });
    
    if (chapterCount > 0) {
      return res.status(400).json({ 
        error: 'Cannot delete volume with existing chapters' 
      });
    }
    
    await Volume.findByIdAndDelete(id);
    res.json({ message: 'Volume deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;