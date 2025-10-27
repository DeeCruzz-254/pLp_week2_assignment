const { v4: uuidv4 } = require('uuid');
let products = require('../data/products.json'); // Load the mock data
const { NotFoundError } = require('../errors/customErrors');

// --- CRUD Operations (Task 2) ---

exports.getAll = (category, limit, page, search) => {
    let result = products;

    // Task 5: Filtering by category
    if (category) {
        result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    // Task 5: Search by name
    if (search) {
        result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }

    // Task 5: Pagination
    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || result.length;
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = pageNum * limitNum;
    
    const paginatedResult = result.slice(startIndex, endIndex);

    return {
        products: paginatedResult,
        total: result.length,
        page: pageNum,
        totalPages: Math.ceil(result.length / limitNum)
    };
};

exports.getById = (id) => {
    const product = products.find(p => p.id === id);
    if (!product) {
        throw new NotFoundError(`Product with ID ${id} not found.`);
    }
    return product;
};

exports.create = (data) => {
    const newProduct = { id: uuidv4(), ...data };
    products.push(newProduct);
    return newProduct;
};

exports.update = (id, data) => {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) {
        throw new NotFoundError(`Product with ID ${id} cannot be updated because it was not found.`);
    }
    // Simple deep merge (better handled with a dedicated library in production)
    products[index] = { ...products[index], ...data, id: products[index].id }; 
    return products[index];
};

exports.remove = (id) => {
    const initialLength = products.length;
    products = products.filter(p => p.id !== id);
    if (products.length === initialLength) {
        throw new NotFoundError(`Product with ID ${id} not found and therefore could not be deleted.`);
    }
    return true;
};

// --- Advanced Features (Task 5) ---
exports.getStats = () => {
    return products.reduce((acc, product) => {
        const category = product.category || 'Uncategorized';
        acc[category] = (acc[category] || 0) + 1;
        return acc;
    }, {});
};