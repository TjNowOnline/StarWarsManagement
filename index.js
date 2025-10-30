const express = require('express');
const path = require('path');

const characterRoutes = require('./routes/characters');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = 3000;

app.use(express.json());

// Static frontend
app.use(express.static(path.join(__dirname, 'public')));

// Logging middleware
app.use(logger);

// Routes
app.use('/characters', characterRoutes);

// Redirect
app.get('/go-to-luke', (req, res) => {
    res.redirect(302, '/characters/1');
});

// 404 middleware
app.use(notFound);

// Global error handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`Star Wars API server running on http://localhost:${PORT}`);
});
