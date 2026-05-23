const express = require('express');
const cors = require('cors');
const healthRouter = require('./routes/health');
const seasonRouter = require('./routes/season');
const matchweeksRouter = require('./routes/matchweeks');
const momentsRouter = require('./routes/moments');

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || '*',
}));
app.use(express.json());

// Routes
app.use('/health', healthRouter);
app.use('/api/season', seasonRouter);
app.use('/api/matchweeks', matchweeksRouter);
app.use('/api/moments', momentsRouter);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Global error handler
app.use((err, req, res, _next) => {
  console.error('[error]', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
