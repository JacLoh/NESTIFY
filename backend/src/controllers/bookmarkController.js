const { addBookmark, getBookmarks, isBookmarked } = require("../models/bookmarkModel");

const bookmarkProperty = async (req, res) => {
    const { userId, propertyId } = req.body;

    // Ensure the logged-in user matches the userId provided
    if (req.user.id !== parseInt(userId)) {
        return res.status(403).json({ message: "Forbidden: Cannot bookmark for other users" });
    }

    try {
        const alreadyBookmarked = await isBookmarked(userId, propertyId);
        if (alreadyBookmarked) {
            return res.status(409).json({ message: "Property already bookmarked" });
        }

        await addBookmark(userId, propertyId);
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

module.exports = { bookmarkProperty, getUserBookmarks };
