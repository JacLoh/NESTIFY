// src/repositories/bookmarkRepository.js
const pool = require("../config/db");

// Insert a bookmark
async function addBookmark(userId, propertyId) {
  await pool.query(
    "INSERT INTO bookmarks (user_id, property_id) VALUES (?, ?)",
    [userId, propertyId]
  );
}

// Remove a bookmark
async function removeBookmark(userId, propertyId) {
  await pool.query(
    "DELETE FROM bookmarks WHERE user_id = ? AND property_id = ?",
    [userId, propertyId]
  );
}

// Get all bookmarks for a user, JOIN on properties.id
async function getBookmarks(userId) {
  const [rows] = await pool.query(`
    SELECT p.*
    FROM bookmarks b
    JOIN properties p ON b.property_id = p.id
    WHERE b.user_id = ?
  `, [userId]);
  return rows;
}

// Check if it's already bookmarked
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
