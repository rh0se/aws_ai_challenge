const { S3Client, GetObjectCommand, HeadBucketCommand } = require('@aws-sdk/client-s3');

const BUCKET = process.env.AWS_S3_BUCKET_NAME;
const REGION = process.env.AWS_REGION || 'eu-central-1';
const TIMEOUT_MS = 10_000;

const s3 = new S3Client({
  region: REGION,
  requestHandler: {
    requestTimeout: TIMEOUT_MS,
  },
});

/**
 * Verify that the S3 bucket is reachable.
 * Throws if the bucket cannot be reached within TIMEOUT_MS.
 */
async function checkS3Connectivity() {
  const command = new HeadBucketCommand({ Bucket: BUCKET });
  await s3.send(command);
}

/**
 * Fetch and parse a JSON file from S3.
 * @param {string} key - S3 object key
 * @returns {Promise<any>} Parsed JSON content
 */
async function fetchJSON(key) {
  const command = new GetObjectCommand({ Bucket: BUCKET, Key: key });
  const response = await s3.send(command);
  const body = await streamToString(response.Body);
  return JSON.parse(body);
}

/**
 * Convert a readable stream to a string.
 * @param {import('stream').Readable} stream
 * @returns {Promise<string>}
 */
function streamToString(stream) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    stream.on('data', (chunk) => chunks.push(chunk));
    stream.on('end', () => resolve(Buffer.concat(chunks).toString('utf-8')));
    stream.on('error', reject);
  });
}

module.exports = { checkS3Connectivity, fetchJSON };
