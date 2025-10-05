const axios = require('axios');
const { externalApiBase, externalApiKey } = require('../config');

// Simple retry wrapper for transient failures
async function withRetry(fn, { retries = 2, delayMs = 300 } = {}) {
  let lastErr;
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (i === retries) break;
      await new Promise(r => setTimeout(r, delayMs));
    }
  }
  throw lastErr;
}

async function fetchDemoInfo() {
  // Example: hitting a public API (replace with your provider)
  const headers = {};
  if (externalApiKey) headers['Authorization'] = `Bearer ${externalApiKey}`;

  const url = `${externalApiBase}/entries`;
  return withRetry(async () => {
    const res = await axios.get(url, { headers, timeout: 5000 });
    return res.data;
  });
}

module.exports = { fetchDemoInfo };
