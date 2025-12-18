const {User, File} = require("../models");
const hashPassword = require("../utils/hashpassword");
const comparePassword = require("../utils/comparepassword");
const generateToken = require("../utils/generateToken");
const generateCode = require("../utils/generateCode");
const sendEmail = require("../utils/sendEmail");

const signup = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const isEmailExist = await User.findOne({ email });
    
    if (isEmailExist) {
      return res.status(400).json({
        status: false,
        message: "Email already exists"
      });
    }

    const hashedPassword = await hashPassword(password);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role
    });

    await newUser.save();

    res.status(201).json({
      status: true,
      message: "User registered successfully"
    });

  } catch (error) {
    next(error);
  }
};

const signin = async (req, res, next) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            res.code = 401;
            throw new Error("Invalid Credentials");
        }
        const match = await comparePassword(password, user.password);
        if(!match){
            res.code = 401;
            throw new Error("Invalid Credentials");
        }

        const token = generateToken(user);

        res.status(200).json({code: 200, status: true, message: "Signin Successful", data: {token}});
    } catch (error) {
        next(error)
    }
};

const verifyCode = async (req, res, next) => {
    try {
        const {email} = req.body;
        const user = await User.findOne({email});
        if(!user){
            res.status(404);
            throw new Error("User not found");

        }
        //user.isVerified === true is same as user.isVerified
        if(user.isVerified){
            res.status(400);
            throw new Error("User already verified");
        }

        const code = generateCode(6);
        user.verificationCode = code;
        await user.save();

        //send email logic here (omitted)
        await sendEmail({
            emailTo: user.email,
            subject: "Email Verification Code",
            code,
            content: "verify your Account"
        });

        res.status(200).json({code: 200, status: true, message: "Verification code sent to email"});

    } catch (error) {
        next(error)
    }
};

const verifyUser = async (req, res, next) => {
    try {
        const {email, code} = req.body;
        const user = await User.findOne({email});
        if(!user){
            res.code = 404;
            throw new Error("User not found");
        }

        if(user.verificationCode !== code){
            res.code = 400;
            throw new Error("Invalid verification code");
        }

        user.isVerified = true;
        user.verificationCode = null;
        await user.save();

        res.status(200).json({code: 200, status: true, message: "User verified successfully"});

    } catch (error) {
        next(error);
    }
};

const forgotPasswordCode = async (req, res, next) => {
    try {
        const {email} = req.body;
        const user = await User.findOne({email});
        if(!user){
            res.code = 404;
            throw new Error("User not found");
        }

        const code = generateCode(6);
        user.forgotPasswordCode = code;
        await user.save();

        await sendEmail({
            emailTo: user.email,
            subject: "Forgot Password Code",
            code,
            content: "Use this code to reset your password"
        });

        res.status(200).json({code: 200, status: true, message: "Forgot password code sent to email"});
    } catch (error) {
        next(error);
    }
};

const recoverPassword = async (req, res, next) => {
    try {
        const {email, code, password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            res.code = 404;
            throw new Error("User not found");
        }

        if(user.forgotPasswordCode !== code){
            res.code = 400;
            throw new Error("Invalid forgot password code");
        }

        const hashedPassword = await hashPassword(password);
        user.password = hashedPassword;
        user.forgotPasswordCode = null;
        await user.save();

        res.status(200).json({code: 200, status: true, message: "Password recovered successfully"});

    } catch (error) {
        next(error);
    }
};

const changePassword = async (req, res, next) => {
    try {
        const {oldPassword, newPassword} = req.body;

        const user = await User.findById(req.user._id); // Also fixed the syntax here
        if(!user){
            res.code = 404;
            throw new Error("user not found")
        }

        const match = await comparePassword(oldPassword, user.password);
        if(!match){
            res.code = 400;
            throw new Error("Old password doesnot match")
        }

        if(oldPassword === newPassword){
            res.code = 400;
            throw new Error ("You are providing old password")
        }

        const hashedPassword = await hashPassword(newPassword);
        user.password = hashedPassword;
        await user.save();

        res.status(200).json({code: 200, status: true, message: "password changed successfully"});
    } catch (error) {
        next(error);
    }
};

const updateProfile = async (req, res, next) => {
    try {
        const {_id} = req.user;
        const {name, email, profilePic} = req.body;

        const user = await User.findById(_id).select("-password -verificationCode -forgotPasswordCode");
        if(!user){
            res.code = 404;
            throw new Error("User not found")
        }

        if(email) {
           const isUserExist = await User.findOne({email}); 
           if(isUserExist && isUserExist.email === email && String(user._id) != String(isUserExist._id)){
            res.code = 400;
            throw new Error("User already Exits!")
           }
        }

        if(profilePic){
            const file = await File.findById(profilePic);
            if(!file){
                res.code = 404;
                throw new Error("File not Found");
            }
        }

        user.name = name ? name : user.name;
        user.email = email ? email : user.email;
        user.profilePic= profilePic;

        if(email){
            user.isVerified = false
        }

        await user.save();

        res.status(200).json({code : 200, status: true, message:"User Profile updated successfully", data: {user}})
    } catch (error) {
        next(error);
    }
};

const currentUser = async (req, res, next) => {
    try {
        const {_id} = req.user;

        const user = await User.findById(_id).select("-password -verificationCode -forgotPasswordCode")
        .populate("profilePic");
        if(!user){
            res.code =404;
            throw new Error("User not Found")
        }

        res.status(200).json({code: 200, status: true, message:"Got Current Successfully", data: {user}});
    } catch (error) {
        next(error);
    }
}

module.exports = { 
    signup, 
    signin, 
    verifyCode, 
    verifyUser, 
    forgotPasswordCode, 
    recoverPassword, 
    changePassword,
    updateProfile,
    currentUser,
};