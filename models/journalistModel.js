// models/journalistModel.js

let journalists = [
    { id: 1, name: "Alice Reporter", email: "alice@news.com" },
    { id: 2, name: "Bob Writer", email: "bob@news.com" },
    { id: 3, name: "Charlie Editor", email: "charlie@news.com" },
];

const getAllJournalists = () => journalists;

const getJournalistById = (id) => journalists.find((j) => j.id === parseInt(id));

const createJournalist = (name, email) => {
    const newJournalist = { id: journalists.length + 1, name, email };
    journalists.push(newJournalist);
    return newJournalist;
};

const updateJournalist = (id, name, email) => {
    const index = journalists.findIndex((j) => j.id === parseInt(id));
    if (index === -1) return null;
    journalists[index] = { id: parseInt(id), name, email };
    return journalists[index];
};

const deleteJournalist = (id) => {
    const index = journalists.findIndex((j) => j.id === parseInt(id));
    if (index === -1) return null;
    return journalists.splice(index, 1)[0];
};

module.exports = {
    getAllJournalists,
    getJournalistById,
    createJournalist,
    updateJournalist,
    deleteJournalist,
};