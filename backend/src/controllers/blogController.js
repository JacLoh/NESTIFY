// const blogService = require("../services/blogService");

// const createBlog = async (req, res) => {
//   try {
//     // Extract properties from request body
//     const { userId, title, type, description, image_url } = req.body;
//     const blogId = await blogService.createBlog(
//       userId,
//       title,
//       type,
//       description,
//       image_url
//     );
//     return res.status(201).json({ blog_id: blogId });
//   } catch (error) {
//     console.error("Error creating blog:", error);
//     return res.status(500).json({ message: "Internal Server Error" });
//   }
// };

// const getAllBlogs = async (req, res) => {
//   try {
//     const blogs = await blogService.getAllBlogs();
//     return res.json(blogs);
//   } catch (error) {
//     console.error("Error fetching blogs:", error);
//     return res.status(500).json({ message: "Internal Server Error" });
//   }
// };

// const getBlogById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const blog = await blogService.getBlogById(id);
//     if (!blog) return res.status(404).json({ message: "Blog not found" });
//     return res.json(blog);
//   } catch (error) {
//     console.error("Error fetching blog:", error);
//     return res.status(500).json({ message: "Internal Server Error" });
//   }
// };

// const getBlogsByUserId = async (req, res) => {
//   try {
//     const { userId } = req.params;
//     const blogs = await blogService.getBlogsByUserId(userId);
//     return res.json(blogs);
//   } catch (error) {
//     console.error("Error fetching blogs by user:", error);
//     return res.status(500).json({ message: "Internal Server Error" });
//   }
// };

// const deleteBlog = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const affectedRows = await blogService.deleteBlog(id);
//     if (affectedRows === 0) return res.status(404).json({ message: "Blog not found" });
//     return res.json({ message: "Blog deleted successfully" });
//   } catch (error) {
//     console.error("Error deleting blog:", error);
//     return res.status(500).json({ message: "Internal Server Error" });
//   }
// };

// const updateBlog = async (req, res) => {
//   try {
//     const { id } = req.params; // blog_id from the URL
//     const { title, type, description, image_url } = req.body;

//     const updatedBlog = await blogService.updateBlog(
//       id,
//       title,
//       type,
//       description,
//       image_url
//     );

//     if (!updatedBlog) {
//       return res
//         .status(404)
//         .json({ message: "Blog not found or failed to update" });
//     }
//     return res.json(updatedBlog);
//   } catch (error) {
//     console.error("Error updating blog:", error);
//     return res.status(500).json({ message: "Internal Server Error" });
//   }
// };

// // existing exports
// module.exports = {
//   createBlog,
//   getAllBlogs,
//   getBlogById,
//   getBlogsByUserId,
//   deleteBlog,
//   updateBlog,
// };

const blogService = require("../services/blogService");

const createBlog = async (req, res) => {
  try {
    const { userId, title, type, description, image_url } = req.body;
    const blogId = await blogService.createBlog(
      userId,
      title,
      type,
      description,
      image_url
    );
    return res.status(201).json({ blog_id: blogId });
  } catch (error) {
    console.error("Error creating blog:", error);
    return res.status(500).json({ message: "Internal Server Error" });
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

    // 1) Check if blog exists
    const existingBlog = await blogService.getBlogById(id);
    if (!existingBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    // 2) Check if this user is the owner
    if (existingBlog.user_id !== req.user.id) {
      return res.status(403).json({ message: "Forbidden: Not blog owner" });
    }

    // 3) Proceed with deletion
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
    const { id } = req.params; // blog_id from the URL
    const { title, type, description, image_url } = req.body;

    // 1) Check if blog exists
    const existingBlog = await blogService.getBlogById(id);
    if (!existingBlog) {
      return res
        .status(404)
        .json({ message: "Blog not found" });
    }

    // 2) Ownership check
    if (existingBlog.user_id !== req.user.id) {
      return res.status(403).json({ message: "Forbidden: Not blog owner" });
    }

    // 3) Perform update
    const updatedBlog = await blogService.updateBlog(
      id,
      title,
      type,
      description,
      image_url
    );

    if (!updatedBlog) {
      return res
        .status(404)
        .json({ message: "Blog not found or failed to update" });
    }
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
