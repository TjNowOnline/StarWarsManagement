// Router for /characters.

const express = require('express');
const router = express.Router();

const ctrl = require('../controllers/charactersController');

// GET /characters -> alle karakterer
router.get('/', ctrl.getAllCharacters);

// POST /characters -> opret ny karakter
router.post('/', ctrl.createCharacter);

// GET /characters/:id -> hent enkelt karakter
router.get('/:id', ctrl.getCharacterById);

// GET /characters/:id/download -> download en tekstfil for karakter
router.get('/:id/download', ctrl.downloadCharacterFile);

module.exports = router;
