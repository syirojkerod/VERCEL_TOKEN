const express = require('express');
const cors = require('cors');
const path = require('path');

require('dotenv').config();
const { initDB } = require('./db');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const schoolRoutes = require('./routes/schoolRoutes');
app.use('/api', schoolRoutes);

// initialize DB (if env provided)
initDB().then((pool) => {
  if (pool) console.log('Database connection ready');
}).catch((err) => console.error('DB init error', err));

// Serve static files from the React app
app.use(express.static(path.join(__dirname, '../frontend/build')));

// The "catchall" handler: for any request that doesn't
// match one above, send back index.html.
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});