const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();

// View engine and static
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// DB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log('[lab-final-b] Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Attach lab-final-b routes
require('./index')(app);

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`[lab-final-b] Dev server running on http://localhost:${port}`);
});
