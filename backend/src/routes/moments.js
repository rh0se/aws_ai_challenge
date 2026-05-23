const express = require('express');
const { getFavouriteMoments } = require('../services/dataService');

const router = express.Router();

// GET /api/moments — Requirement 4.1 / 4.2
router.get('/', async (req, res) => {
  try {
    const moments = await getFavouriteMoments();
    res.status(200).json(moments);
  } catch (err) {
    console.error('[moments] Failed to retrieve favourite moments:', err.message);
    res.status(503).json({
      error: 'Favourite moments data is temporarily unavailable. Please try again later.',
    });
  }
});

module.exports = router;
