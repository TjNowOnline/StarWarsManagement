// Controller-logik for characters.
// Validering samt handlinger

const { characters, getNextId } = require('../data/inMemoryDB');

// Tilladte roller
const ALLOWED_ROLES = ['Jedi', 'Sith', 'Rebel', 'Smuggler'];

/**
 * GET /characters
 * Returnerer listen af karakterer i JSON.
 */
function getAllCharacters(req, res, next) {
    try {
        res.json(characters);
    } catch (err) {
        next(err);
    }
}

/**
 * GET /characters/:id
 * Returnerer en enkelt karakter efter id.
 * Hvis ikke fundet, returner 404 med JSON-fejl.
 */
function getCharacterById(req, res, next) {
    try {
        const id = parseInt(req.params.id, 10);
        const character = characters.find(c => c.id === id);
        if (!character) {
            return res.status(404).json({ error: 'Character not found' });
        }
        res.json(character);
    } catch (err) {
        next(err);
    }
}

/**
 * POST /characters
 * Tilføjer en ny karakter til den in-memory database.
 * Validerer name >= 2 og role i tilladt liste.
 * Hvis noget forkert, returner 400 med JSON error: { error: "..." }
 */
function createCharacter(req, res, next) {
    try {
        const { name, role, description } = req.body || {};

        // Validering
        if (!name || typeof name !== 'string' || name.trim().length < 2) {
            return res.status(400).json({ error: 'Name must be at least 2 characters long' });
        }

        if (!role || typeof role !== 'string' || !ALLOWED_ROLES.includes(role)) {
            return res.status(400).json({ error: "Role must be 'Jedi', 'Sith', 'Rebel' or 'Smuggler'" });
        }

        const newCharacter = {
            id: getNextId(),
            name: name.trim(),
            role,
            description: description ? String(description) : ''
        };

        characters.push(newCharacter);

        // Returner det nyoprettede objekt (201 Created)
        res.status(201).json(newCharacter);
    } catch (err) {
        next(err);
    }
}

/**
 * GET /characters/:id/download
 * Sender en tekstfil med karakterbeskrivelse som download.
 */
function downloadCharacterFile(req, res, next) {
    try {
        const id = parseInt(req.params.id, 10);
        const character = characters.find(c => c.id === id);
        if (!character) {
            return res.status(404).json({ error: 'Character not found' });
        }

        const fileName = `${character.name.replace(/\s+/g, '_')}_description.txt`;
        const fileContent = `Name: ${character.name}\nRole: ${character.role}\nDescription: ${character.description || 'No description.'}\nID: ${character.id}\n`;

        // Indstil headers for download og send indholdet som fil
        res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.send(fileContent);
    } catch (err) {
        next(err);
    }
}

module.exports = {
    getAllCharacters,
    getCharacterById,
    createCharacter,
    downloadCharacterFile
};
