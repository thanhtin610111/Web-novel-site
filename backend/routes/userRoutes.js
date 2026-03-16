const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const User = require('../models/User');

// Đăng ký
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Vui lòng nhập đầy đủ thông tin' });
    }

    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res.status(400).json({ message: 'Username hoặc Email đã tồn tại' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password_hash: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: 'Đăng ký thành công' });
  } catch (error) {
    console.error('❌ Lỗi đăng ký:', error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Tìm user theo email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Tên đăng nhập hoặc mật khẩu không đúng' });
    }

    // Kiểm tra mật khẩu
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ message: 'Tên đăng nhập hoặc mật khẩu không đúng' });
    }

    // Lưu thông tin vào session (bao gồm author_profile)
    req.session.user = {
      id: user._id.toString(),
      username: user.username,
      email: user.email,
      avatar_url: user.avatar_url,
      role: user.role,
      is_active: user.is_active,
      created_at: user.created_at,
      author_profile: user.author_profile || null,
      statistics: user.statistics || null
    };

    res.json({ message: 'Đăng nhập thành công', user: req.session.user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// Check session
router.get('/check-session', (req, res) => {
  if (req.session.user) {
    res.json({ loggedIn: true, user: req.session.user });
  } else {
    res.json({ loggedIn: false });
  }
});

// Logout
router.post('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ message: 'Lỗi khi logout' });
    res.clearCookie('connect.sid');
    res.json({ message: 'Đăng xuất thành công' });
  });
});

// Update profile
router.put('/update', async (req, res) => {
  try {
    if (!req.session.user) {
      return res.status(401).json({ message: 'Bạn chưa đăng nhập' });
    }

    const { 
      username,           
      avatar_url, 
      bio,
      pen_name,
      facebook,
      discord,
      password,           
      current_password    
    } = req.body;

    console.log('Update request data:', {
      username, avatar_url, bio, pen_name, facebook, discord,
      hasPassword: !!password, hasCurrentPassword: !!current_password
    });

    const currentUser = await User.findById(req.session.user.id);
    if (!currentUser) {
      return res.status(404).json({ message: 'Không tìm thấy user' });
    }

    if (username && username !== currentUser.username) {
      const existingUser = await User.findOne({ 
        username: username, 
        _id: { $ne: req.session.user.id }
      });
      if (existingUser) {
        return res.status(400).json({ message: 'Username đã tồn tại, vui lòng chọn username khác' });
      }
    }

    const updateData = {
      username: username || currentUser.username,
      avatar_url: avatar_url || currentUser.avatar_url,
      updated_at: new Date()
    };

    // Xử lý đổi mật khẩu
    if (password && password.trim() !== '') {
      console.log('🔐 Processing password change...');
      if (!current_password) {
        return res.status(400).json({ message: 'Vui lòng nhập mật khẩu hiện tại để đổi mật khẩu mới' });
      }
      const isCurrentPasswordValid = await bcrypt.compare(current_password, currentUser.password_hash);
      if (!isCurrentPasswordValid) {
        return res.status(400).json({ message: 'Mật khẩu hiện tại không đúng' });
      }
      updateData.password_hash = await bcrypt.hash(password, 10);
      console.log('✅ Password will be updated');
    }

    // Xử lý author profile
    if (bio !== undefined || pen_name !== undefined || facebook !== undefined || discord !== undefined) {
      console.log('📝 Updating author profile...');
      updateData['author_profile.bio'] = bio !== undefined ? bio : (currentUser.author_profile?.bio || '');
      updateData['author_profile.pen_name'] = pen_name !== undefined ? pen_name : (currentUser.author_profile?.pen_name || '');
      updateData['author_profile.social_links.facebook'] = facebook !== undefined ? facebook : (currentUser.author_profile?.social_links?.facebook || '');
      updateData['author_profile.social_links.discord'] = discord !== undefined ? discord : (currentUser.author_profile?.social_links?.discord || '');
      updateData['author_profile.created_at'] = currentUser.author_profile?.created_at || new Date();
    }

    console.log('Final update data:', updateData);

    const updatedUser = await User.findByIdAndUpdate(
      req.session.user.id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'Không thể cập nhật user' });
    }

    console.log('✅ User updated successfully:', updatedUser.username);

    // Cập nhật lại session với thông tin mới
    req.session.user = {
      id: updatedUser._id.toString(),
      username: updatedUser.username,
      avatar_url: updatedUser.avatar_url,
      role: updatedUser.role,
      is_active: updatedUser.is_active,
      created_at: updatedUser.created_at,
      author_profile: updatedUser.author_profile || null,
      statistics: updatedUser.statistics || null
    };

    let message = 'Cập nhật thông tin thành công';
    if (password && password.trim() !== '') {
      message += ' (bao gồm mật khẩu)';
    }

    res.json({ 
      message: message, 
      user: req.session.user 
    });
  } catch (error) {
    console.error('❌ Lỗi cập nhật thông tin:', error);
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
});

module.exports = router;