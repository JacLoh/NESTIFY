const {
    addBlogBookmark,
    removeBlogBookmark,
    isBlogBookmarked,
    getBlogBookmarksByUser,
  } = require("../repositories/blogBookmarkRepository");
  
  async function bookmarkBlog(userId, blogId) {
    // Check if already bookmarked
    if (await isBlogBookmarked(userId, blogId)) {
      throw new Error("Blog already bookmarked");
    }
    await addBlogBookmark(userId, blogId);
  }
  
  async function unbookmarkBlog(userId, blogId) {
    await removeBlogBookmark(userId, blogId);
  }
  
  async function fetchUserBlogBookmarks(userId) {
    return await getBlogBookmarksByUser(userId);
  }
  
  module.exports = {
    bookmarkBlog,
    unbookmarkBlog,
    fetchUserBlogBookmarks,
  };
  