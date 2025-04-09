const pool = require("../config/db");

// Insert a new blog
async function createBlog({ userId, title, type, description, imageUrl }) {
  const [result] = await pool.query(
    `INSERT INTO blogs (user_id, title, \`type\`, description, image_url)
     VALUES (?, ?, ?, ?, ?)`,
    [userId, title, type, description, imageUrl]
  );
  return result.insertId; // Newly inserted blog_id
}

async function getAllBlogs() {
  const [rows] = await pool.query(`
    SELECT * FROM blogs ORDER BY created_at DESC
  `);
  return rows;
}

async function getBlogById(blogId) {
  const [rows] = await pool.query(
    `SELECT * FROM blogs WHERE blog_id = ?`,
    [blogId]
  );
  return rows[0] || null;
}

async function getBlogsByUserId(userId) {
  const [rows] = await pool.query(
    `SELECT * FROM blogs WHERE user_id = ? ORDER BY created_at DESC`,
    [userId]
  );
  return rows;
}

async function deleteBlog(blogId) {
  const [result] = await pool.query(
    `DELETE FROM blogs WHERE blog_id = ?`,
    [blogId]
  );
  return result.affectedRows;
}

async function updateBlog(blogId, title, type, description, imageUrl) {
  // 1) run the UPDATE query WITHOUT a 'content' column
  await pool.query(
    `UPDATE blogs
     SET title = ?, \`type\` = ?, description = ?, image_url = ?
     WHERE blog_id = ?`,
    [title, type, description, imageUrl, blogId]
  );

  // 2) fetch the updated row
  const [rows] = await pool.query(
    `SELECT * FROM blogs WHERE blog_id = ?`,
    [blogId]
  );
  return rows[0] || null;
}

module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  getBlogsByUserId,
  deleteBlog,
  updateBlog,
};