const { check, param } = require("express-validator");
const { default: mongoose } = require("mongoose");


const addpostValidator = [
    check("title").notEmpty().withMessage("Title is required"),

    check("file").custom(async (file) =>{
        if(file && !mongoose.Types.ObjectId.isValid(file)){
            throw "Invalid file id"
        }
    }),

    check("category")
    .notEmpty().
    withMessage("Category is required")
    .custom(async (Category) =>{
        if(Category && !mongoose.Types.ObjectId.isValid(Category)){
            throw "Invalid category id";
        }
    }),
];

const updatePostValidator = [

    check("file").custom(async (file) =>{
        if(file && !mongoose.Types.ObjectId.isValid(file)){
            throw "Invalid file id"
        }
    }),

    check("category")
    .custom(async (Category) =>{
        if(Category && !mongoose.Types.ObjectId.isValid(Category)){
            throw "Invalid category id";
        }
    }),
];

const idValidator =[
    param("id").custom(async(id) => {
        if(id && !mongoose.Types.ObjectId.isValid(id)){
            throw "Invalid post id"
        }
    })
];

module.exports ={ addpostValidator, updatePostValidator, idValidator};