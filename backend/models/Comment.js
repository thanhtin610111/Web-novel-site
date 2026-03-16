const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  chapter_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Chapter', required: true },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  username: String,
  avatar_url: String,

  content: String,
  likes: { type: Number, default: 0 },
  dislikes: { type: Number, default: 0 },

  is_spoiler: { type: Boolean, default: false },
  is_deleted: { type: Boolean, default: false },
  is_pinned: { type: Boolean, default: false },

  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Comment', commentSchema);
