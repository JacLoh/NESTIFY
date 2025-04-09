// src/controllers/blogBookmarkController.js
const {
    bookmarkBlog,
    unbookmarkBlog,
    fetchUserBlogBookmarks
  } = require("../services/blogBookmarkService");
  
  // POST /api/blog-bookmarks
  async function bookmark(req, res) {
    const { userId, blogId } = req.body;
    if (req.user.id !== parseInt(userId)) {
      return res.status(403).json({ message: "Forbidden: Wrong user" });
    }
    try {
      await bookmarkBlog(userId, blogId);
      return res.status(201).json({ message: "Blog bookmarked" });
    } catch (err) {
      console.error("Error bookmarking blog:", err);
      return res.status(409).json({ message: err.message });
    }
  }
  
  // GET /api/blog-bookmarks/:userId
  async function fetchBookmarks(req, res) {
    const { userId } = req.params;
    if (req.user.id !== parseInt(userId)) {
      return res.status(403).json({ message: "Forbidden: Wrong user" });
    }
    try {
      const bookmarks = await fetchUserBlogBookmarks(userId);
      return res.json(bookmarks);
    } catch (err) {
      console.error("Error fetching blog bookmarks:", err);
      return res.status(500).json({ message: err.message });
    }
  }
  
  // DELETE /api/blog-bookmarks
  async function deleteBookmark(req, res) {
    const { userId, blogId } = req.body;
    if (req.user.id !== parseInt(userId)) {
      return res.status(403).json({ message: "Forbidden: Wrong user" });
    }
    try {
      await unbookmarkBlog(userId, blogId);
      return res.json({ message: "Blog bookmark removed" });
    } catch (err) {
      console.error("Error removing blog bookmark:", err);
      return res.status(500).json({ message: err.message });
    }
  }
  
  module.exports = {
    bookmark,
    fetchBookmarks,
    deleteBookmark,
  };
  