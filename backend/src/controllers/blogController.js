const blogService = require('../services/blogService');
const path = require('path');
const fs = require('fs');

const createBlog = async (req, res) => {
  try {
    const { title, type, description } = req.body;
    const userId = req.user.id;
    const imageFile = req.file;

    if (!title) {
      return res.status(400).json({ message: 'Title is required.' });
    }
    if (!type) {
      return res.status(400).json({ message: 'Type (category) is required.' });
    }
    if (!description) {
      return res.status(400).json({ message: 'Description is required.' });
    }
    if (!imageFile) {
      return res.status(400).json({ message: 'Image is required.' });
    }

    const imageUrl = `/uploads/${imageFile.filename}`;
    const blogId = await blogService.createBlog(userId, title, type, description, imageUrl);
    return res
  .status(201)
  .json({ blog_id: blogId, message: "Blog created successfully" });


  } catch (error) {
    console.error('Error creating blog:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};


const getAllBlogs = async (req, res) => {
  try {
    const blogs = await blogService.getAllBlogs();
    return res.json(blogs);
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await blogService.getBlogById(id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    return res.json(blog);
  } catch (error) {
    console.error("Error fetching blog:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const getBlogsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const blogs = await blogService.getBlogsByUserId(userId);
    return res.json(blogs);
  } catch (error) {
    console.error("Error fetching blogs by user:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const existingBlog = await blogService.getBlogById(id);
    if (!existingBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    // 2) Check if this user is the owner or an admin
    if (existingBlog.user_id !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }
    const affectedRows = await blogService.deleteBlog(id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: "Blog not found" });
    }

    return res.json({ message: "Blog deleted successfully" });
  } catch (error) {
    console.error("Error deleting blog:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, type, description } = req.body;
    const imageFile = req.file;

    if (!title || !type || !description || !imageFile) {
      return res.status(400).json({ message: 'All fields including image are required.' });
    }

    const existingBlog = await blogService.getBlogById(id);
    if (!existingBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    // 2) Ownership check
    if (existingBlog.user_id !== req.user.id && req.user.role !== "admin"){
      return res.status(403).json({ message: "Forbidden: Not blog owner" });
    }

    if (existingBlog.image_url) {
      const oldImagePath = path.join(__dirname, '..', 'public', existingBlog.image_url);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }

    const imageUrl = `/uploads/${imageFile.filename}`;


    const updatedBlog = await blogService.updateBlog(id, title, type, description, imageUrl);
    return res.json(updatedBlog);
  } catch (error) {
    console.error("Error updating blog:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  getBlogsByUserId,
  deleteBlog,
  updateBlog,
};
