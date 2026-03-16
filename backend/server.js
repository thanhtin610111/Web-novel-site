const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const session = require('express-session');
const app = express();

//  Middleware
app.use(bodyParser.json());

// ✅ CORS phải bật credentials
app.use(cors({
  origin: 'http://localhost:5173', 
  credentials: true
}));

// ✅ Cấu hình session
app.use(session({
  secret: 'secret-key', // đổi thành key bảo mật hơn
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // true nếu dùng HTTPS
    httpOnly: true,

  }
}));

// Kết nối MongoDB
mongoose.connect('')
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ Failed to connect to MongoDB:', err));

// ✅ Import routes
const userRoutes = require('./routes/userRoutes');
const novelRoutes = require('./routes/novelRoutes');
app.use('/api/users', userRoutes);
app.use('/api/novels', novelRoutes);


// Start server
const PORT = 5002;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
