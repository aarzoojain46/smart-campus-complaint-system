const express = require('express');
const cors = require('cors');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '20kb' }));
app.use((req, res, next) => {
  req.body = req.body || {};
  next();
});

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Smart Campus API is running' });
});
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/complaints', require('./routes/complaintRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/staff', require('./routes/staffRoutes'));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
