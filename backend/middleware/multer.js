// middleware/multer.js
import multer from 'multer';
import path from 'path';
import fs from 'fs';

export const storagePath = 'storage'; // exported for reuse

if (!fs.existsSync(storagePath)) {
    fs.mkdirSync(storagePath);
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, storagePath);
    },
    filename: function (req, file, cb) {
        const ext = path.extname(file.originalname);
        const fileName = Date.now() + ext;
        cb(null, fileName);
    }
});

const fileFilter = (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
        return cb(new Error('Only image files are allowed'), false);
    }
    cb(null, true);
};

export const upload = multer({ storage, fileFilter });
