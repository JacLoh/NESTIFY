
const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");


const {
  bookmark,
  fetchBookmarks,
  deleteBookmark,
} = require("../controllers/blogBookmarkController");


router.post("/", verifyToken, bookmark);


router.get("/:userId", verifyToken, fetchBookmarks);


router.delete("/", verifyToken, deleteBookmark);

module.exports = router;
