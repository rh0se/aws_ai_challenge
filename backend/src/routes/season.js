const express = require('express');
const { getSeasonStats } = require('../services/dataService');

const router = express.Router();

// GET /api/season — Requirement 2.1 / 2.2
router.get('/', async (req, res) => {
  try {
    const stats = await getSeasonStats();
    res.status(200).json(stats);
  } catch (err) {
    console.error('[season] Failed to retrieve season stats:', err.message);
    res.status(503).json({
      error: 'Season statistics are temporarily unavailable. Please try again later.',
    });
  }
});

module.exports = router;
