// server.js (Simplified)
const express = require('express');
const bodyParser = require('body-parser'); // Task 3
const loggerMiddleware = require('./src/middleware/loggerMiddleware'); // Task 3
const errorHandler = require('./src/errors/errorHandler'); // Task 4
const productRoutes = require('./src/routes/productRoutes'); // Task 2

const app = express();
const PORT = process.env.PORT || 3000;

// Task 3: Middleware Implementation
app.use(loggerMiddleware); // Custom Logger
app.use(bodyParser.json()); // JSON Body Parser

// Task 1: "Hello World" Route
app.get('/', (req, res) => {
    res.send('Hello World! Welcome to the Express.js API.');
});

// Task 2: RESTful API Routes
app.use('/api/products', productRoutes);

// Task 4: Global Error Handler (MUST be last)
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});