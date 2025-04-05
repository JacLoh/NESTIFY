const pool = require("../config/db");

const addBookmark = async (userId, propertyId) => {
    await pool.query("INSERT INTO bookmarks (user_id, property_id) VALUES (?, ?)", [userId, propertyId]);
};

const getBookmarks = async (userId) => {
    const [rows] = await pool.query(
        "SELECT properties.* FROM bookmarks JOIN properties ON bookmarks.property_id = properties.id WHERE bookmarks.user_id = ?",
        [userId]
    );
    return rows;
};
const isBookmarked = async (userId, propertyId) => {
    const [rows] = await pool.query(
        "SELECT * FROM bookmarks WHERE user_id = ? AND property_id = ?",
        [userId, propertyId]
    );
    return rows.length > 0;
};

module.exports = { addBookmark, getBookmarks, isBookmarked };

