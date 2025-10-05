const dotenv = require('dotenv');
dotenv.config();

const config = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 4000,
  mongoUri: process.env.MONGO_URI || '',
  externalApiBase: process.env.EXTERNAL_API_BASE || 'https://api.publicapis.org',
  externalApiKey: process.env.EXTERNAL_API_KEY || ''
};

module.exports = config;
