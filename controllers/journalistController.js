// controllers/journalistController.js

const journalistModel = require("../models/journalistModel");
const articleModel = require("../models/articleModel");

const getAllJournalists = (req, res) => {
    res.status(200).json(journalistModel.getAllJournalists());
};

const getJournalistById = (req, res) => {
    const journalist = journalistModel.getJournalistById(req.params.id);
    if (!journalist) return res.status(404).json({ message: "Journalist not found" });
    res.status(200).json(journalist);
};

const createJournalist = (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ message: "Name and email are required" });
    }
    const newJournalist = journalistModel.createJournalist(name, email);
    res.status(201).json(newJournalist);
};

const updateJournalist = (req, res) => {
    const { name, email } = req.body;
    const updated = journalistModel.updateJournalist(req.params.id, name, email);
    if (!updated) return res.status(404).json({ message: "Journalist not found" });
    res.status(200).json(updated);
};

const deleteJournalist = (req, res) => {
    const deleted = journalistModel.deleteJournalist(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Journalist not found" });
    res.status(200).json({ message: "Journalist deleted", journalist: deleted });
};

const getArticlesByJournalist = (req, res) => {
    const journalist = journalistModel.getJournalistById(req.params.id);
    if (!journalist) return res.status(404).json({ message: "Journalist not found" });
    const articles = articleModel.getArticlesByJournalist(req.params.id);
    res.status(200).json(articles);
};

module.exports = {
    getAllJournalists,
    getJournalistById,
    createJournalist,
    updateJournalist,
    deleteJournalist,
    getArticlesByJournalist,
};