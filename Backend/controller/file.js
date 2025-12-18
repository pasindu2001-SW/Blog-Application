const path = require("path");
const {validateExtension} = require("../validators/file");
const {uploadFileS3, signedUrl, deleteFileS3} = require("../utils/awsS3");
const { File } = require("../models");


const uploadFile = async (req, res, next) => {
    try {
        const {file} = req;
        
        if(!file){
            res.code=400;
            throw new Error("File is not Selected")
        }

        const ext = path.extname(file.originalname)
        const isValidExt = validateExtension(ext);

        if(!isValidExt){
            res.code = 400;
            throw new Error("Only .jpg or .jpeg or .png format is Allowed")
        }

        const Key = await uploadFileS3({file, ext});

        let newFile = null;

        if(Key){
            newFile = new File({
                key: Key, 
                size: file.size,
                mimetype: file.mimetype,
                createdBy: req.user._id,
            })

            await newFile.save();
        }

        res.status(201).json({
            code: 201, 
            status: true, 
            message: "File Uploaded Successfully", 
            data: {Key, _id: newFile._id}
        });
    } catch (error) {
        next(error);
    }
};

const getSignedUrl = async (req, res, next) => {
    try {
        const {key} = req.query;
        const url = await signedUrl(key);

        res.status(200).json({code: 200, status: 200, message:"Got Signed Url Successully", body:{url}});
    } catch (error) {
        next(error);
    }
};

const deleteFile = async (req, res, next) => {
    try {
        const {key} = req.query;

        await deleteFileS3(key);
        await File.findOneAndDelete({key});

        res.status(200).json({code: 200, status: 200, message:"File Deleted Successully"});
    } catch (error) {
        next(error);
    }
};

module.exports = {uploadFile, getSignedUrl,deleteFile};