const mongoose = require('mongoose');

const chapterSchema = new mongoose.Schema({
  novel_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Novel', required: true },
  volume_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Volume', required: true },
  
  // Số thứ tự trong tập (1, 2, 3...)
  chapter_number: { type: Number, required: true },
  
  // Số thứ tự tổng thể trong novel (1, 2, 3, 4... liên tục qua các tập)
  overall_number: { type: Number, required: true },
  
  title: { type: String, required: true },
  slug: { type: String, unique: true, required: true },
  content: String,
  word_count: Number,
  author_notes: String,

  status: { type: String, enum: ['draft', 'scheduled', 'published'], default: 'draft' },
  scheduled_publish_at: Date,

  views: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  comments_count: { type: Number, default: 0 },

  created_at: { type: Date, default: Date.now },
  published_at: Date,
  updated_at: { type: Date, default: Date.now }
});

// Đảm bảo không có chapter trùng số trong cùng 1 volume
chapterSchema.index({ volume_id: 1, chapter_number: 1 }, { unique: true });

// Đảm bảo không có overall_number trùng trong cùng 1 novel
chapterSchema.index({ novel_id: 1, overall_number: 1 }, { unique: true });

// Middleware để tự động tạo slug và word count
chapterSchema.pre('save', function(next) {
  if (this.isModified('title') || this.isNew) {
    this.slug = `${this.overall_number}-${this.title.toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .trim()}`;
  }
  
  if (this.isModified('content') && this.content) {
    this.word_count = this.content.split(/\s+/).filter(word => word.length > 0).length;
  }
  
  this.updated_at = Date.now();
  next();
});

module.exports = mongoose.model('Chapter', chapterSchema);