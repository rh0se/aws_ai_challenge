const express = require('express');
const { checkS3Connectivity } = require('../services/s3Service');

const router = express.Router();

// GET /health — Requirement 5.4 / 5.5 / 5.6
router.get('/', async (req, res) => {
  try {
    await checkS3Connectivity();
    res.status(200).json({ status: 'ok', dataStore: 'reachable' });
  } catch (err) {
    console.error('[health] Data store unreachable:', err.message);
    res.status(503).json({
      status: 'error',
      dataStore: 'unreachable',
      message: 'The data store (S3) is currently unreachable.',
    });
  }
});

module.exports = router;
