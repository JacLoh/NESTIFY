const blogRepository = require("../repositories/blogRepository");

async function createBlog(userId, title, type, description, imageUrl) {
  const newBlogId = await blogRepository.createBlog({
    userId,
    title,
    type,
    description,
    imageUrl,
  });
  return newBlogId;
}

async function getAllBlogs() {
  return blogRepository.getAllBlogs();
}

async function getBlogById(blogId) {
  return blogRepository.getBlogById(blogId);
}

async function getBlogsByUserId(userId) {
  return blogRepository.getBlogsByUserId(userId);
}

async function deleteBlog(blogId) {
  return blogRepository.deleteBlog(blogId);
}

async function updateBlog(id, title, type, description, imageUrl) {
  // call the repository to perform the SQL update
  const updated = await blogRepository.updateBlog(
    id,
    title,
    type,
    description,
    imageUrl
  );
  return updated; // might be null if not found
}

module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  getBlogsByUserId,
  deleteBlog,
  updateBlog,
};