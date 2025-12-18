const authController = require('../controller/auth');
const categoryController = require("./category");
const fileController = require("./file");
const postController = require("./Post");

module.exports = { 
    authController, 
    categoryController, 
    fileController,
    postController,
};