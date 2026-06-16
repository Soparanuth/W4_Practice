// controllers/articleController.js

const articleModel = require("../models/articleModel");

const getAllArticles = (req, res) => {
    res.status(200).json(articleModel.getAllArticles());
};

const getArticleById = (req, res) => {
    const article = articleModel.getArticleById(req.params.id);
    if (!article) return res.status(404).json({ message: "Article not found" });
    res.status(200).json(article);
};

const createArticle = (req, res) => {
    const { title, content, journalistId, categoryId } = req.body;
    if (!title || !content || !journalistId || !categoryId) {
        return res.status(400).json({ message: "title, content, journalistId, categoryId are required" });
    }
    const newArticle = articleModel.createArticle(title, content, journalistId, categoryId);
    res.status(201).json(newArticle);
};

const updateArticle = (req, res) => {
    const { title, content, journalistId, categoryId } = req.body;
    const updated = articleModel.updateArticle(req.params.id, title, content, journalistId, categoryId);
    if (!updated) return res.status(404).json({ message: "Article not found" });
    res.status(200).json(updated);
};

const deleteArticle = (req, res) => {
    const deleted = articleModel.deleteArticle(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Article not found" });
    res.status(200).json({ message: "Article deleted", article: deleted });
};

module.exports = { getAllArticles, getArticleById, createArticle, updateArticle, deleteArticle };