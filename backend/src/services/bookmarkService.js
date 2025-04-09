const { addBookmark, removeBookmark, getBookmarks, isBookmarked } = require("../repositories/bookmarkRepository");

// Bookmark a property if not already
const bookmarkProperty = async (userId, propertyId) => {
  if (await isBookmarked(userId, propertyId)) {
    throw new Error("Property already bookmarked");
  }
  await addBookmark(userId, propertyId);
};

const getUserBookmarks = async (userId) => {
  return await getBookmarks(userId);
};

const deleteBookmarkProperty = async (userId, propertyId) => {
  await removeBookmark(userId, propertyId);
};

module.exports = {
  bookmarkProperty,
  getUserBookmarks,
  deleteBookmarkProperty,
};
