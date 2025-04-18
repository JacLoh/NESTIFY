
const pool = require("../config/db");


async function addBookmark(userId, propertyId) {
  await pool.query(
    "INSERT INTO bookmarks (user_id, property_id) VALUES (?, ?)",
    [userId, propertyId]
  );
}


async function removeBookmark(userId, propertyId) {
  await pool.query(
    "DELETE FROM bookmarks WHERE user_id = ? AND property_id = ?",
    [userId, propertyId]
  );
}


async function getBookmarks(userId) {
  const [rows] = await pool.query(`
    SELECT p.*
    FROM bookmarks b
    JOIN properties p ON b.property_id = p.id
    WHERE b.user_id = ?
  `, [userId]);
  return rows;
}


async function isBookmarked(userId, propertyId) {
  const [rows] = await pool.query(
    "SELECT * FROM bookmarks WHERE user_id = ? AND property_id = ?",
    [userId, propertyId]
  );
  return rows.length > 0;
}

module.exports = {
  addBookmark,
  removeBookmark,
  getBookmarks,
  isBookmarked,
};
