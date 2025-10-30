// Log-middleware der logger method, url og tidspunkt.

module.exports = function logger(req, res, next) {
    const now = new Date().toISOString();
    console.log(`[${now}] ${req.method} ${req.originalUrl}`);
    next();
};
