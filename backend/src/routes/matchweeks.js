const express = require('express');
const { getMatchweeks } = require('../services/dataService');

const router = express.Router();

// GET /api/matchweeks — Requirement 3.1 / 3.2
router.get('/', async (req, res) => {
  try {
    const matchweeks = await getMatchweeks();
    res.status(200).json(matchweeks);
  } catch (err) {
    console.error('[matchweeks] Failed to retrieve matchweek data:', err.message);
    res.status(503).json({
      error: 'Matchweek data is temporarily unavailable. Please try again later.',
    });
  }
});

module.exports = router;
