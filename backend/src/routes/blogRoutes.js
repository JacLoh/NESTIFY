const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { createBlog, getAllBlogs, getBlogById, getBlogsByUserId, deleteBlog, updateBlog } = require('../controllers/blogController');

// Create a new blog with image upload
router.post('/', verifyToken, upload.single('image'), createBlog);

// Other routes
router.get('/', getAllBlogs);
router.get('/user/:userId', getBlogsByUserId);
router.get('/:id', getBlogById);
router.put('/:id', verifyToken, upload.single('image'), updateBlog);
router.delete('/:id', verifyToken, deleteBlog);

module.exports = router;
