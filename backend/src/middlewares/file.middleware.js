const multer = require("multer");

const upload = multer({
    storage: multer.memoryStorage(), // resume pdf stored temporary
    limits: {
        fileSize: 3 * 1024 * 1024 // 3 MB 
    }
});

module.exports = upload;