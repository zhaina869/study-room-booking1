const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static('public'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.use('/auth', require('./routes/authRoutes'));
app.use('/rooms', require('./routes/roomRoutes'));
app.use('/bookings', require('./routes/bookingRoutes'));

const PORT = process.env.PORT || 3000;
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/auth') && !req.path.startsWith('/rooms')) {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  } else {
    next();
  }
});
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
