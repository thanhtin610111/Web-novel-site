const mongoose = require('mongoose');

const socialLinksSchema = new mongoose.Schema({
  facebook: String,
  discord: String
}, { _id: false });

const authorProfileSchema = new mongoose.Schema({
  pen_name: String,
  bio: String,
  social_links: socialLinksSchema,
  created_at: { type: Date, default: Date.now }
}, { _id: false });

const statisticsSchema = new mongoose.Schema({
  novels_created: Number,
  total_chapters: Number,
  total_followers: Number,
  total_views: Number,
  avg_rating: Number
}, { _id: false });

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  email: { type: String, unique: true, required: true },
  password_hash: { type: String, required: true },
  avatar_url: String,
  role: { type: String, enum: ['user', 'admin'], default: 'user' },

  author_profile: authorProfileSchema,
  statistics: statisticsSchema,

  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
  is_active: { type: Boolean, default: true }
});

module.exports = mongoose.model('User', userSchema);
