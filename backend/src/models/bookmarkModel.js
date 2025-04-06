const pool = require("../config/db");

// Insert a bookmark record (only if it doesn't already exist)
const addBookmark = async (userId, propertyId) => {
  await pool.query(
    "INSERT INTO bookmarks (user_id, property_id) VALUES (?, ?)",
    [userId, propertyId]
  );
};

// Remove a bookmark record
const removeBookmark = async (userId, propertyId) => {
  await pool.query(
    "DELETE FROM bookmarks WHERE user_id = ? AND property_id = ?",
    [userId, propertyId]
  );
};

// Get all bookmarked properties for a user
const getBookmarks = async (userId) => {
  const [rows] = await pool.query(
    `SELECT properties.* 
     FROM bookmarks 
     JOIN properties ON bookmarks.property_id = properties.id 
     WHERE bookmarks.user_id = ?`,
    [userId]
  );
  return rows;
};

// Check if a property is already bookmarked by the user
const isBookmarked = async (userId, propertyId) => {
  const [rows] = await pool.query(
    "SELECT * FROM bookmarks WHERE user_id = ? AND property_id = ?",
    [userId, propertyId]
  );
  return rows.length > 0;
};

module.exports = {
  addBookmark,
  removeBookmark,
  getBookmarks,
  isBookmarked,
};
