const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const { uploadImage } = require("../controllers/uploadController");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");


router.post("/property", verifyAdmin, upload.single("image"), uploadImage);


router.post("/blog", verifyToken, upload.single("image"), uploadImage);

module.exports = router;
