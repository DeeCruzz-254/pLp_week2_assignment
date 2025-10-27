const { UnauthorizedError } = require('../errors/customErrors'); // You'll need this too!

module.exports = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    const expectedKey = process.env.API_KEY || 'SECRET_DEV_KEY'; // From .env

    if (!apiKey || apiKey !== expectedKey) {
        // Task 4: Throw a custom error
        return next(new UnauthorizedError('Access Denied: Invalid or missing API key.'));
    }
    next();
};