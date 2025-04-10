const express = require('express');
const router = express.Router();
<<<<<<< HEAD
const { verifyToken } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { createBlog, getAllBlogs, getBlogById, getBlogsByUserId, deleteBlog, updateBlog } = require('../controllers/blogController');

// Create a new blog with image upload
router.post('/', verifyToken, upload.single('image'), createBlog);
=======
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
>>>>>>> 2e6d1bf414187fa923d6e749b054de81fe667f45

// Other routes
router.get('/', getAllBlogs);
router.get('/user/:userId', getBlogsByUserId);
router.get('/:id', getBlogById);
router.put('/:id', verifyToken, upload.single('image'), updateBlog);
router.delete('/:id', verifyToken, deleteBlog);

module.exports = router;
