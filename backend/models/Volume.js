const mongoose = require('mongoose');

const volumeSchema = new mongoose.Schema({
  novel_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Novel', required: true },
  volume_number: { type: Number, required: true },
  title: { type: String, required: true },
  slug: { type: String, required: true },
  description: String,
  
  // Metadata
  total_chapters: { type: Number, default: 0 },
  status: { type: String, enum: ['ongoing', 'completed'], default: 'ongoing' },
  
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

// Đảm bảo mỗi novel không có volume trùng số
volumeSchema.index({ novel_id: 1, volume_number: 1 }, { unique: true });

// Middleware để tự động tạo slug
volumeSchema.pre('save', function(next) {
  if (this.isModified('title') || this.isNew) {
    this.slug = this.title.toLowerCase()
      .replace(/[^\w\s-]/g, '') // Loại bỏ ký tự đặc biệt
      .replace(/\s+/g, '-')     // Thay space bằng -
      .trim();
  }
  this.updated_at = Date.now();
  next();
});

module.exports = mongoose.model('Volume', volumeSchema);