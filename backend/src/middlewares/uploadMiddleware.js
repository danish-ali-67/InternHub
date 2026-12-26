import multer from "multer";

// Store uploaded files temporarily in memory
const storage =  multer.memoryStorage();

// Allow only PDF files
const fileFilter = (req, file, cb) => {
    if(file.mimetype === "application/pdf"){
        cb(null, true);
    } else{
        cb(new Error("Only PDF files are allowed."), false);
    }
};

// Configure Multer
const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024, // maximum 5MB
    },
});

export default upload;