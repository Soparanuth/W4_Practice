// models/articleModel.js

let articles = [
    { id: 1, title: "AI in 2025", content: "AI is growing fast.", journalistId: 1, categoryId: 1 },
    { id: 2, title: "Climate Change", content: "Global warming updates.", journalistId: 2, categoryId: 2 },
    { id: 3, title: "Sports News", content: "Latest sports updates.", journalistId: 1, categoryId: 3 },
];

const getAllArticles = () => articles;

const getArticleById = (id) => articles.find((a) => a.id === parseInt(id));

const createArticle = (title, content, journalistId, categoryId) => {
    const newArticle = {
        id: articles.length + 1,
        title,
        content,
        journalistId: parseInt(journalistId),
        categoryId: parseInt(categoryId),
    };
    articles.push(newArticle);
    return newArticle;
};

const updateArticle = (id, title, content, journalistId, categoryId) => {
    const index = articles.findIndex((a) => a.id === parseInt(id));
    if (index === -1) return null;
    articles[index] = { id: parseInt(id), title, content, journalistId, categoryId };
    return articles[index];
};

const deleteArticle = (id) => {
    const index = articles.findIndex((a) => a.id === parseInt(id));
    if (index === -1) return null;
    return articles.splice(index, 1)[0];
};

const getArticlesByJournalist = (journalistId) =>
    articles.filter((a) => a.journalistId === parseInt(journalistId));

const getArticlesByCategory = (categoryId) =>
    articles.filter((a) => a.categoryId === parseInt(categoryId));

module.exports = {
    getAllArticles,
    getArticleById,
    createArticle,
    updateArticle,
    deleteArticle,
    getArticlesByJournalist,
    getArticlesByCategory,
};