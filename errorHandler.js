module.exports = (err, req, res, next) => {
    // Check if it's one of your custom errors
    if (err.statusCode) {
        return res.status(err.statusCode).json({
            status: 'error',
            message: err.message,
        });
    }

    // Handle generic server crashes (The 500 you mentioned before!)
    console.error(err.stack); // Log the stack for debugging
    res.status(500).json({
        status: 'error',
        message: 'An unexpected internal server error occurred.',
    });
};