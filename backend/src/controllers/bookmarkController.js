const { addBookmark, getBookmarks, removeBookmark } = require("../models/bookmarkModel");

const bookmarkProperty = async (req, res) => {
    const { userId, propertyId, propertyTitle } = req.body;
    try {
        await addBookmark(userId, propertyId, propertyTitle);
        res.status(201).json({ message: "Property bookmarked" });
    } catch (error) {
        res.status(500).json({ message: "Error bookmarking property", error });
    }
};

const getUserBookmarks = async (req, res) => {
    const { userId } = req.params;

    if (req.user.id !== parseInt(userId)) {
        return res.status(403).json({ message: "Forbidden: Cannot access other users' bookmarks" });
    }

    try {
        const bookmarks = await getBookmarks(userId);
        res.json(bookmarks);
    } catch (error) {
        res.status(500).json({ message: "Error fetching bookmarks", error });
    }
};

const deleteBookmark = async (req, res) => {
    const { userId, propertyId } = req.body;
    try {
      await removeBookmark(userId, propertyId);
      return res.json({ message: "Bookmark deleted" });
    } catch (error) {
      return res.status(500).json({ error: "Failed to delete bookmark" });
    }
  };

module.exports = { bookmarkProperty, getUserBookmarks, deleteBookmark };
