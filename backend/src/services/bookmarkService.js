const { addBookmark, getBookmarks, isBookmarked } = require("../repositories/bookmarkRepository");

const bookmarkProperty = async (userId, propertyId) => {
    if (await isBookmarked(userId, propertyId)) {
        throw new Error("Property already bookmarked");
    }
    await addBookmark(userId, propertyId);
};

const getUserBookmarks = async (userId) => {
    return await getBookmarks(userId);
};

module.exports = { bookmarkProperty, getUserBookmarks };
