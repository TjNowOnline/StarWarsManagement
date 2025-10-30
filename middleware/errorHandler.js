// Global error-handler. Sender fejlinformation som JSON.
module.exports = function errorHandler(err, req, res, next) {
    console.error('Unexpected error:', err);
    res.status(500).json({ error: 'Internal server error' });
};
