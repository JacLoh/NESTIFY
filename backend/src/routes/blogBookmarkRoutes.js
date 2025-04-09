// src/routes/blogBookmarkRoutes.js
const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");

// IMPORT your blog bookmark controllers
const {
  bookmark,
  fetchBookmarks,
  deleteBookmark,
} = require("../controllers/blogBookmarkController");

// POST /api/blog-bookmarks
router.post("/", verifyToken, bookmark);

// GET /api/blog-bookmarks/:userId
router.get("/:userId", verifyToken, fetchBookmarks);

// DELETE /api/blog-bookmarks
router.delete("/", verifyToken, deleteBookmark);

module.exports = router;
