require('dotenv').config();
const app = require('./app');
const { checkS3Connectivity } = require('./services/s3Service');

const PORT = process.env.PORT || 3001;

async function start() {
  // Startup S3 connectivity check (Requirement 5.2)
  console.log('[startup] Checking S3 connectivity...');
  try {
    await checkS3Connectivity();
    console.log('[startup] S3 connectivity check: SUCCESS');
  } catch (err) {
    console.error('[startup] S3 connectivity check: FAILED —', err.message);
    console.warn('[startup] Server will start but data endpoints will return 503 until S3 is reachable.');
  }

  app.listen(PORT, () => {
    console.log(`[server] Bundesliga Wrapped backend running on port ${PORT}`);
  });
}

start();
