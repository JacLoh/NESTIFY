// const express = require("express");
// const router = express.Router();
// const { verifyToken } = require("../middleware/authMiddleware");
// const {
//   createBlog,
//   getAllBlogs,
//   getBlogById,
//   getBlogsByUserId,
//   deleteBlog,
// } = require("../controllers/blogController");

// // Create a new blog
// router.post("/", verifyToken, createBlog);

// // Get all blogs
// router.get("/", verifyToken, getAllBlogs);

// // Get blogs by user
// router.get("/user/:userId", verifyToken, getBlogsByUserId);

// // Delete a blog
// router.delete("/:id", verifyToken, deleteBlog);

// // Get a single blog by id
// router.get("/:id", verifyToken, getBlogById);

// module.exports = router;

const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");
const {
  createBlog,
  getAllBlogs,
  getBlogById,
  getBlogsByUserId,
  deleteBlog,
  updateBlog,
} = require("../controllers/blogController");
const { verifyAdmin } = require("../middleware/authMiddleware");
router.delete("/blogs/:id", verifyAdmin, deleteBlog);
// Create a new blog
router.post("/", verifyToken, createBlog);

// Get all blogs
router.get("/", verifyToken, getAllBlogs);

// Get blogs by user
router.get("/user/:userId", verifyToken, getBlogsByUserId);

// Delete a blog
router.delete("/:id", verifyToken, deleteBlog);

// **Update** a blog
router.put("/:id", verifyToken, updateBlog);

// Get a single blog by id
router.get("/:id", verifyToken, getBlogById);

module.exports = router;