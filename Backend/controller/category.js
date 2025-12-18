const {Category, User} = require("../models");

const addCategory = async (req, res, next) => {
    try {
        const {title, desc} = req.body;
        const {_id} = req.user;

        const isCategoryExist = await Category.findOne({title});
        if(isCategoryExist){
            res.code = 400;
            throw new Error("Category already exits")
        }

        const user = await User.findById(_id);
        if(!user){
            res.code = 404;
            throw new Error("User not Found")
        }

        const newCategory = new Category({title, desc, updateBy: _id});
        await newCategory.save();
        
        res.status(200).json({code: 200, status: true, message: "Category added Successfully"});
    } catch (error) {
        next(error);
    }
};

const updateCategory = async (req, res, next) => {
    try {
        const {id} = req.params;
        const {_id} = req.user;
        const {title, desc} = req.body;

        const category = await Category.findById(id);
        if(!category){
            res.code = 404;
            throw new Error("Category not Found");
        }

        const isCategoryExist = await Category.findOne({title});
        if(isCategoryExist && isCategoryExist.title === title && String(isCategoryExist._id) !== String(category._id)){
            res.code = 400;
            throw new Error("Title already Exits")
        }

        category.title = title ? title : category.title;
        category.desc = desc;
        category.updateBy = _id;
        await category.save();

        res.status(200).json({code: 200, status: true, message: "category updated successfully", data: {category},})
    } catch (error) {
        next(error);
    }
};

const deleteCategory = async (req, res, next) => {
    try {
        const {id} = req.params;

        const category = await Category.findById(id);
        if(!category){
            res.code = 404;
            throw new Error("Category not Found");
        }

        await Category.findByIdAndDelete(id);

        res.status(200).json({code: 200, status: true, message: "Category Deleted successfully"});

    } catch (error) {
        next(error);
    }
};

const getCategory = async (req, res, next) => {
    try {
        const {q, size, page} = req.query;
        let query = {}

        const sizeNumber = parseInt(size) || 10;
        const pageNumber = parseInt(page) || 1;
        if(q){
            const search = RegExp(q, "i");
            
            query= {$or: [{title: search}, {desc: search}]};
        }
        const total = await Category.countDocuments(query);
        const pages = Math.ceil(total/ sizeNumber);
        const categories = await Category.find(query).skip((pageNumber - 1) * sizeNumber).limit(sizeNumber).sort({updateBy: -1});

        res.status(200).json({code: 200, status: true, message: "Get the category list successfully", data: {categories, total, pages}});
    } catch (error) {
        next(error);
    }
};

const getCategories = async (req, res, next) => {
    try {
        const {id} = req.params;
        
        const categories = await Category.findById(id);
        if(!categories){
            res.code = 404;
            throw new Error("Category not found")
        }

        res.status(200).json({code: 200, status: true, message: "Got the category Successfully", data:{categories}});
    } catch (error) {
        next(error);
    }
}

module.exports = {
    addCategory, 
    updateCategory, 
    deleteCategory, 
    getCategory,
    getCategories,
};