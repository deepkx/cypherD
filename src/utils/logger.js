const morgan = require('morgan');

// Dev-friendly HTTP logger
const httpLogger = morgan(':method :url :status :response-time ms - :res[content-length]');

module.exports = { httpLogger };
