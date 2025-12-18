const express = require("express");
const router = express.Router();
const {categoryController} = require("../controller");
const {addCategoryValidator, idValidator } = require("../validators/category");
const validate = require("../validators/validator");
const isAuth = require("../middlewares/isAuth");
const isAdmin = require("../middlewares/isAdmin");

router.post("/", isAuth,isAdmin,addCategoryValidator,validate, categoryController.addCategory);

router.put('/:id', isAuth, isAdmin,idValidator,validate, categoryController.updateCategory);

router.delete('/:id', isAuth, isAdmin, idValidator, validate, categoryController.deleteCategory);

router.get('/', isAuth, categoryController.getCategory);

router.get('/:id', isAuth,idValidator, validate, categoryController.getCategories)

module.exports = router;