const { addBookmark, removeBookmark, getBookmarks, isBookmarked } = require("../models/bookmarkModel");

const bookmarkProperty = async (req, res) => {
  const { userId, propertyId } = req.body;

  // Ensure the logged-in user is bookmarking for themselves
  if (req.user.id !== parseInt(userId)) {
    return res.status(403).json({ message: "Forbidden: Cannot bookmark for other users" });
  }

  try {
    const alreadyBookmarked = await isBookmarked(userId, propertyId);
    if (alreadyBookmarked) {
      return res.status(409).json({ message: "Property already bookmarked" });
    }

    await addBookmark(userId, propertyId);
    return res.status(201).json({ message: "Property bookmarked" });
  } catch (error) {
    console.error("Error bookmarking property:", error);
    return res.status(500).json({ message: "Error bookmarking property", error });
  }
};

// GET /api/bookmarks/:userId
const getUserBookmarks = async (req, res) => {
  const { userId } = req.params;

  // Ensure the logged-in user is accessing their own bookmarks
  if (req.user.id !== parseInt(userId)) {
    return res.status(403).json({ message: "Forbidden: Cannot access other users' bookmarks" });
  }

  try {
    const bookmarks = await getBookmarks(userId);
    return res.json(bookmarks);
  } catch (error) {
    console.error("Error fetching bookmarks:", error);
    return res.status(500).json({ message: "Error fetching bookmarks", error });
  }
};

// DELETE /api/bookmarks
const deleteBookmark = async (req, res) => {
  const { userId, propertyId } = req.body;
  try {
    await removeBookmark(userId, propertyId);
    return res.status(200).json({ message: "Bookmark removed" });
  } catch (error) {
    console.error("Error removing bookmark:", error);
    return res.status(500).json({ message: "Error removing bookmark", error });
  }
};

module.exports = {
  bookmarkProperty,
  getUserBookmarks,
  deleteBookmark,
};