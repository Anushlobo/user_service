import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
const storage = multer.diskStorage({
    destination: (res, file, cb) => {
        cb(null, "upload/");
    },
    filename: (req, file, cb) => {
        const ext = file.originalname.split(".")[1];
        cb(null, uuidv4() + "." + ext);
    },
});
const fileFilter = (req, file, cb) => {
    if (file.mimetype === "image/jpeg" || file.mimetype === "image/png") {
        cb(null, true);
    }
    else {
        cb(new Error("Invalid file type ,only images are allowed "), false);
    }
};
export const upload = multer({ storage, fileFilter });
