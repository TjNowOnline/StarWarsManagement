// 404-middleware
// Returnerer JSON { error: "Not Found" } med status 404.

module.exports = function notFound(req, res, next) {
    res.status(404).json({ error: 'Route not found' });
};
