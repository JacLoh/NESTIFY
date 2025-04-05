const { bookmarkProperty, getUserBookmarks } = require("../services/bookmarkService");

const bookmark = async (req, res) => {
    const { userId, propertyId } = req.body;
    if (req.user.id !== parseInt(userId)) {
        return res.status(403).json({ message: "Forbidden: Cannot bookmark for other users" });
    }

    try {
        await bookmarkProperty(userId, propertyId);
        res.status(201).json({ message: "Property bookmarked" });
    } catch (error) {
        res.status(409).json({ message: error.message });
    }
};

const fetchBookmarks = async (req, res) => {
    const { userId } = req.params;
    if (req.user.id !== parseInt(userId)) {
        return res.status(403).json({ message: "Forbidden: Cannot access other users' bookmarks" });
    }

    try {
        const bookmarks = await getUserBookmarks(userId);
        res.json(bookmarks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { bookmark, fetchBookmarks };
