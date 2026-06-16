// controllers/categoryController.js

const categoryModel = require("../models/categoryModel");
const articleModel = require("../models/articleModel");

const getAllCategories = (req, res) => {
    res.status(200).json(categoryModel.getAllCategories());
};

const getCategoryById = (req, res) => {
    const category = categoryModel.getCategoryById(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.status(200).json(category);
};

const createCategory = (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: "Name is required" });
    const newCategory = categoryModel.createCategory(name);
    res.status(201).json(newCategory);
};

const updateCategory = (req, res) => {
    const { name } = req.body;
    const updated = categoryModel.updateCategory(req.params.id, name);
    if (!updated) return res.status(404).json({ message: "Category not found" });
    res.status(200).json(updated);
};

const deleteCategory = (req, res) => {
    const deleted = categoryModel.deleteCategory(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Category not found" });
    res.status(200).json({ message: "Category deleted", category: deleted });
};

const getArticlesByCategory = (req, res) => {
    const category = categoryModel.getCategoryById(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });
    const articles = articleModel.getArticlesByCategory(req.params.id);
    res.status(200).json(articles);
};

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
    getArticlesByCategory,
};