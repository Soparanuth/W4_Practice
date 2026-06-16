// controllers/userController.js
// Handles request logic for users

const userModel = require("../models/userModel");

const getAllUsers = (req, res) => {
    const users = userModel.getAllUsers();
    res.status(200).json(users);
};

const getUserById = (req, res) => {
    const user = userModel.getUserById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
};

const createUser = (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ message: "Name and email are required" });
    }
    const newUser = userModel.createUser(name, email);
    res.status(201).json(newUser);
};

const updateUser = (req, res) => {
    const { name, email } = req.body;
    const updated = userModel.updateUser(req.params.id, name, email);
    if (!updated) return res.status(404).json({ message: "User not found" });
    res.status(200).json(updated);
};

const deleteUser = (req, res) => {
    const deleted = userModel.deleteUser(req.params.id);
    if (!deleted) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "User deleted", user: deleted });
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };