const express = require("express");
const { bookmarkProperty, getUserBookmarks } = require("../controllers/bookmarkController");
const { verifyToken } = require("../middleware/authMiddleware");

const router = express.Router();
router.post("/", verifyToken, bookmarkProperty);
router.get("/:userId", verifyToken, getUserBookmarks);

module.exports = router;
