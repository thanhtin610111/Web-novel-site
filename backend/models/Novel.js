const mongoose = require('mongoose');

const authorSchema = new mongoose.Schema({
  name: String,
  pen_name: String
}, { _id: false });

const artistSchema = new mongoose.Schema({
  name: String,
  pen_name: String
}, { _id: false });

const translatorSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String
}, { _id: false });

const novelSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, unique: true, required: true },
  
  // ✅ Thêm các fields thiếu
  alternative_names: [String], // Từ mapFormDataToSchema
  summary: { type: String, required: true }, // Từ mapFormDataToSchema  
  additional_notes: String, // Từ mapFormDataToSchema
  mature_content: { type: Boolean, default: false }, // Từ mapFormDataToSchema
  translation_group: String, // Từ mapFormDataToSchema
  translation_status: { type: String, enum: ['ongoing', 'completed', 'hiatus', 'dropped'] }, // Từ mapFormDataToSchema
  allow_comments: { type: Boolean, default: true }, // Từ mapFormDataToSchema
  total_words: { type: Number, default: 0 }, // Để tính stats
  
  description: String, // Giữ lại nếu muốn dùng cho mô tả chi tiết
  cover_image: String,

  author: authorSchema,
  artist: artistSchema, 
  translator: translatorSchema,

  created_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  type: { type: String, enum: ['original', 'translation'], required: true },
  original_language: String,
  target_language: String,
  genres: [String],
  content_warnings: [String],

  status: { type: String, enum: ['ongoing', 'completed', 'hiatus', 'dropped'], default: 'ongoing' },
  publication_status: { type: String, enum: ['draft', 'published'], default: 'draft' },

  total_chapters: { type: Number, default: 0 },
  views: { type: Number, default: 0 },
  favorites: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  rating_count: { type: Number, default: 0 },

  last_chapter_update: Date,
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
  is_featured: { type: Boolean, default: false }
});

// Middleware để tự động populate thông tin user khi query
novelSchema.pre(['find', 'findOne', 'findOneAndUpdate'], function() {
  this.populate({
    path: 'created_by',
    select: 'pen_name username email'
  });
});

// ✅ Thêm index để tối ưu query
novelSchema.index({ slug: 1 });
novelSchema.index({ created_by: 1 });
novelSchema.index({ status: 1 });
novelSchema.index({ genres: 1 });
novelSchema.index({ created_at: -1 });

module.exports = mongoose.model('Novel', novelSchema);