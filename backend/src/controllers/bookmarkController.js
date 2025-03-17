const { addBookmark, getBookmarks } = require("../models/bookmarkModel");

const bookmarkProperty = async (req, res) => {
    const { userId, propertyId } = req.body;
    try {
        await addBookmark(userId, propertyId);
        res.status(201).json({ message: "Property bookmarked" });
    } catch (error) {
        res.status(500).json({ message: "Error bookmarking property", error });
    }
};

const getUserBookmarks = async (req, res) => {
    const { userId } = req.params;
    try {
        const bookmarks = await getBookmarks(userId);
        res.json(bookmarks);
    } catch (error) {
        res.status(500).json({ message: "Error fetching bookmarks", error });
    }
};

module.exports = { bookmarkProperty, getUserBookmarks };
