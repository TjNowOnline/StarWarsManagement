// Midlertidig in-memory "database"
// Hver karakter har id, name, role, description.

let characters = [
    { id: 1, name: 'Luke Skywalker', role: 'Jedi', description: 'Tatooine farmboy turned Jedi.' },
    { id: 2, name: 'Darth Vader', role: 'Sith', description: 'Once Anakin Skywalker.' },
    { id: 3, name: 'Leia Organa', role: 'Rebel', description: 'Princess, leader in the Rebel Alliance.' },
    { id: 4, name: 'Han Solo', role: 'Smuggler', description: 'Smuggler, captain of the Millennium Falcon.' }
];

function getNextId() {
    return characters.length > 0 ? Math.max(...characters.map(c => c.id)) + 1 : 1;
}

module.exports = {
    characters,
    getNextId
};
