const express = require("express");
const {
  bookmarkProperty,
  getUserBookmarks,
  deleteBookmark,
} = require("../controllers/bookmarkController");
const { verifyToken } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", verifyToken, bookmarkProperty);
router.get("/:userId", verifyToken, getUserBookmarks);
router.delete("/", verifyToken, deleteBookmark);

module.exports = router;
