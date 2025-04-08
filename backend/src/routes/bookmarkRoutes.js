// src/routes/bookmarkRoutes.js
const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");

// IMPORT your property bookmark controllers
const {
  bookmark,
  fetchBookmarks,
  deleteBookmark
} = require("../controllers/bookmarkController");

// POST /api/bookmarks (property)
router.post("/", verifyToken, bookmark);

// GET /api/bookmarks/:userId (property)
router.get("/:userId", verifyToken, fetchBookmarks);

// DELETE /api/bookmarks (property)
router.delete("/", verifyToken, deleteBookmark);

module.exports = router;
