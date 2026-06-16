// models/userModel.js
// Manages user data (in-memory, no database needed)

let users = [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
    { id: 3, name: "Charlie", email: "charlie@example.com" },
];

const getAllUsers = () => users;

const getUserById = (id) => users.find((u) => u.id === parseInt(id));

const createUser = (name, email) => {
    const newUser = { id: users.length + 1, name, email };
    users.push(newUser);
    return newUser;
};

const updateUser = (id, name, email) => {
    const index = users.findIndex((u) => u.id === parseInt(id));
    if (index === -1) return null;
    users[index] = { id: parseInt(id), name, email };
    return users[index];
};

const deleteUser = (id) => {
    const index = users.findIndex((u) => u.id === parseInt(id));
    if (index === -1) return null;
    const deleted = users.splice(index, 1);
    return deleted[0];
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };