// models/categoryModel.js

let categories = [
    { id: 1, name: "Technology" },
    { id: 2, name: "Environment" },
    { id: 3, name: "Sports" },
];

const getAllCategories = () => categories;

const getCategoryById = (id) => categories.find((c) => c.id === parseInt(id));

const createCategory = (name) => {
    const newCategory = { id: categories.length + 1, name };
    categories.push(newCategory);
    return newCategory;
};

const updateCategory = (id, name) => {
    const index = categories.findIndex((c) => c.id === parseInt(id));
    if (index === -1) return null;
    categories[index] = { id: parseInt(id), name };
    return categories[index];
};

const deleteCategory = (id) => {
    const index = categories.findIndex((c) => c.id === parseInt(id));
    if (index === -1) return null;
    return categories.splice(index, 1)[0];
};

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
};