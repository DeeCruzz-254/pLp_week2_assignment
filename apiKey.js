const { UnauthorizedError } = require('../errors/customErrors');

module.exports = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    const expectedKey = process.env.API_KEY || 'DEV_SECRET_KEY'; // Ensure API_KEY is set in .env

    if (!apiKey || apiKey !== expectedKey) {
        // Throw a custom error that the errorHandler will catch
        return next(new UnauthorizedError('Invalid or missing API key.'));
    }
    next();
};