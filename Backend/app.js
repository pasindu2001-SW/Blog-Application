const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');
// Load environment variables from .env file
dotenv.config();
const connectMongodb = require('./init/mongodb');
const { authRoute, categoryRoute, fileRoute, postRoute } = require('./routes');
const { errorHandler } = require('./middlewares');
const notFound  = require('./controller/notfound');

const app = express();

// Connect to MongoDB 
connectMongodb();

// Middleware to parse JSON bodies
app.use(cors({ origin: "http://localhost:5173" }));
app.use(bodyParser.json({limit: "500mb"}));
app.use(bodyParser.urlencoded({ extended: true, limit: "500mb", extended: true}));
app.use(morgan('dev'));

// route section
app.use('/api/v1/auth', authRoute);
app.use('/api/v1/category', categoryRoute);
app.use('/api/v1/file', fileRoute);
app.use('/api/v1/posts', postRoute);


//not found route handler
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});


// Error handling middleware
app.use(errorHandler);


module.exports = app;