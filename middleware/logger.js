// middleware/logger.js
// Logs every incoming request

const logger = (req, res, next) => {
    const now = new Date().toISOString();
    console.log(`[${now}] ${req.method} ${req.url}`);
    next(); // pass to next middleware or route
};

module.exports = logger;