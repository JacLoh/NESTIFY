const pool = require("../config/db");

async function addBlogBookmark(userId, blogId) {
  await pool.query(
    "INSERT INTO blog_bookmarks (user_id, blog_id) VALUES (?, ?)",
    [userId, blogId]
  );
}

async function removeBlogBookmark(userId, blogId) {
  await pool.query(
    "DELETE FROM blog_bookmarks WHERE user_id = ? AND blog_id = ?",
    [userId, blogId]
  );
}

async function isBlogBookmarked(userId, blogId) {
  const [rows] = await pool.query(
    "SELECT * FROM blog_bookmarks WHERE user_id = ? AND blog_id = ?",
    [userId, blogId]
  );
  return rows.length > 0;
}

async function getBlogBookmarksByUser(userId) {
  const [rows] = await pool.query(`
    SELECT b.*
    FROM blog_bookmarks bb
    JOIN blogs b ON bb.blog_id = b.blog_id
    WHERE bb.user_id = ?
    ORDER BY bb.created_at DESC
  `, [userId]);

  return rows;
}

module.exports = {
  addBlogBookmark,
  removeBlogBookmark,
  isBlogBookmarked,
  getBlogBookmarksByUser,
};