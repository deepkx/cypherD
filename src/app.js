const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const { httpLogger } = require('./utils/logger');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middlewares/error');

const app = express();

// Core middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(httpLogger);

// Health
app.get('/health', (req, res) => res.json({ ok: true }));

// API routes
app.use('/api', routes);

// Error handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;
