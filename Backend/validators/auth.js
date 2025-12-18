const {check} = require('express-validator');
const validateEmail = require("./validatorEmail");
const mongoose = require ("mongoose");

const signupValidator = [
    check("name")
        .notEmpty().withMessage("Name is required"),

    check("email")
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Valid email is required"),

    check("password")
        .notEmpty().withMessage("Password is required")
        .isLength({min: 6}).withMessage("Password must be at least 6 characters long"),
];

const signinValidator = [
    check("email").isEmail().withMessage("Valid email is required").notEmpty().withMessage("Email is required"), 
    check("password").notEmpty().withMessage("Password is required"),
];

const emailValidator = [
    check("email").isEmail().withMessage("Valid email is required").notEmpty().withMessage("Email is required"),
];

const verifyUserValidator = [
    check("email")
    .isEmail().withMessage("Valid email is required").
    notEmpty().withMessage("Email is required"),

    check("code").notEmpty().withMessage("Verification code is required"),
];

const recoverPasswordValidator = [
    check("email")
    .isEmail().withMessage("Valid email is required").
    notEmpty().withMessage("Email is required"),

    check("code").notEmpty().withMessage("Verification code is required"),

    check("password").isLength({min: 6}).withMessage("Password must be at least 6 characters long").notEmpty().withMessage("Password is required"),
];

const changePasswordValidator = [
    check("oldPassword").notEmpty().withMessage("old Password is required"),

    check("newPassword").notEmpty().withMessage("New Password is required")
];

const updateProfileValidator = [
    check("email").custom(async (email) => {
        if(email){
            const isValidEmail = validateEmail(email);
            if(!isValidEmail){
                throw "Invalid email"
            }
        }
    }),

    check("profilePic").custom(async (profilePic) => {
        if(profilePic && !mongoose.Types.ObjectId.isValid(profilePic)){
            throw "Invalid profile picture";
        }
    })
];

module.exports = {
    signupValidator, 
    signinValidator, 
    emailValidator, 
    verifyUserValidator, 
    recoverPasswordValidator,
    changePasswordValidator,
    updateProfileValidator
};