// src/controllers/bookmarkController.js
const {
  bookmarkProperty,
  getUserBookmarks,
  deleteBookmarkProperty
} = require("../services/bookmarkService");

// POST /api/bookmarks
const bookmark = async (req, res) => {
  const { userId, propertyId } = req.body;
  if (req.user.id !== parseInt(userId)) {
    return res.status(403).json({ message: "Forbidden: Cannot bookmark for other users" });
  }
  try {
    await bookmarkProperty(userId, propertyId);
    return res.status(201).json({ message: "Property bookmarked" });
  } catch (error) {
    return res.status(409).json({ message: error.message });
  }
};

// GET /api/bookmarks/:userId
const fetchBookmarks = async (req, res) => {
  const { userId } = req.params;
  if (req.user.id !== parseInt(userId)) {
    return res.status(403).json({ message: "Forbidden: Not your bookmarks" });
  }
  try {
    const bookmarks = await getUserBookmarks(userId);
    return res.json(bookmarks);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// DELETE /api/bookmarks
const deleteBookmark = async (req, res) => {
  const { userId, propertyId } = req.body;
  if (req.user.id !== parseInt(userId)) {
    return res.status(403).json({ message: "Forbidden: Cannot delete others' bookmarks" });
  }
  try {
    await deleteBookmarkProperty(userId, propertyId);
    return res.status(200).json({ message: "Bookmark removed" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  bookmark,
  fetchBookmarks,
  deleteBookmark,
};
