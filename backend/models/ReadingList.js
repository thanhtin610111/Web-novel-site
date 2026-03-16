const mongoose = require('mongoose');

const readingProgressSchema = new mongoose.Schema({
  last_read_chapter_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Chapter' },
  reading_time_minutes: Number,
  sessions_count: Number
}, { _id: false });

const readingListSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  novel_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Novel', required: true },

  status: { type: String, enum: ['reading', 'completed', 'plan_to_read', 'dropped', 'on_hold'], default: 'plan_to_read' },
  current_chapter: Number,
  total_chapters_read: Number,

  is_favorite: { type: Boolean, default: false },
  personal_rating: { type: Number, min: 1, max: 5 },
  private_notes: String,

  reading_progress: readingProgressSchema,

  started_at: Date,
  completed_at: Date,
  last_read_at: Date,
  added_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ReadingList', readingListSchema);
