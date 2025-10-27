const express = require('express');
const router = express.Router();
const productService = require('../services/productService');
const authMiddleware = require('../middleware/authMiddleware');
const { validateProduct } = require('../middleware/validationMiddleware');

// Use a wrapper to handle async errors and pass them to the global error handler
const asyncHandler = fn => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

// GET /api/products (List all, Filtering, Pagination, Search)
router.get('/', asyncHandler((req, res) => {
    const { category, limit, page, search } = req.query;
    const data = productService.getAll(category, limit, page, search);
    res.status(200).json({ status: 'success', data });
}));

// GET /api/products/stats (Task 5)
router.get('/stats', asyncHandler((req, res) => {
    const stats = productService.getStats();
    res.status(200).json({ status: 'success', data: stats });
}));

// GET /api/products/:id (Get one)
router.get('/:id', asyncHandler((req, res) => {
    const product = productService.getById(req.params.id); // Throws NotFoundError if not found
    res.status(200).json({ status: 'success', data: product });
}));

// POST /api/products (Create new) - Includes Validation
router.post('/', validateProduct, asyncHandler((req, res) => {
    const newProduct = productService.create(req.body);
    res.status(201).json({ status: 'success', data: newProduct });
}));

// PUT /api/products/:id (Update existing) - Includes Validation
router.put('/:id', validateProduct, asyncHandler((req, res) => {
    const updatedProduct = productService.update(req.params.id, req.body);
    res.status(200).json({ status: 'success', data: updatedProduct });
}));

// DELETE /api/products/:id (Delete) - Includes Authentication
router.delete('/:id', authMiddleware, asyncHandler((req, res) => {
    productService.remove(req.params.id); // Throws NotFoundError if not found
    res.status(204).send(); // 204 No Content for successful deletion
}));

module.exports = router;