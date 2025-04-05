const express = require("express");
const { bookmark, fetchBookmarks } = require("../controllers/bookmarkController");
const { verifyToken } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", verifyToken, bookmark);
router.get("/:userId", verifyToken, fetchBookmarks);

module.exports = router;
