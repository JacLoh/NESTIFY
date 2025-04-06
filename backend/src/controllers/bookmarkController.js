// const { bookmarkProperty, getUserBookmarks } = require("../services/bookmarkService");
// const { addBookmark, removeBookmark, getBookmarks, isBookmarked } = require("../models/bookmarkModel");

// const bookmark = async (req, res) => {
//     const { userId, propertyId } = req.body;
//     if (req.user.id !== parseInt(userId)) {
//         return res.status(403).json({ message: "Forbidden: Cannot bookmark for other users" });
//     }
// const bookmarkProperty = async (req, res) => {
//   const { userId, propertyId } = req.body;

//   // Ensure the logged-in user is bookmarking for themselves
//   if (req.user.id !== parseInt(userId)) {
//     return res.status(403).json({ message: "Forbidden: Cannot bookmark for other users" });
//   }

//     try {
//         await bookmarkProperty(userId, propertyId);
//         res.status(201).json({ message: "Property bookmarked" });
//     } catch (error) {
//         res.status(409).json({ message: error.message });
//     }
//   try {
//     const alreadyBookmarked = await isBookmarked(userId, propertyId);
//     if (alreadyBookmarked) {
//       return res.status(409).json({ message: "Property already bookmarked" });
//     }

//     await addBookmark(userId, propertyId);
//     return res.status(201).json({ message: "Property bookmarked" });
//   } catch (error) {
//     console.error("Error bookmarking property:", error);
//     return res.status(500).json({ message: "Error bookmarking property", error });
//   }
// };

// const fetchBookmarks = async (req, res) => {
//     const { userId } = req.params;
//     if (req.user.id !== parseInt(userId)) {
//         return res.status(403).json({ message: "Forbidden: Cannot access other users' bookmarks" });
//     }
// // GET /api/bookmarks/:userId
// const getUserBookmarks = async (req, res) => {
//   const { userId } = req.params;

//   // Ensure the logged-in user is accessing their own bookmarks
//   if (req.user.id !== parseInt(userId)) {
//     return res.status(403).json({ message: "Forbidden: Cannot access other users' bookmarks" });
//   }

//   try {
//     const bookmarks = await getBookmarks(userId);
//     return res.json(bookmarks);
//   } catch (error) {
//     console.error("Error fetching bookmarks:", error);
//     return res.status(500).json({ message: "Error fetching bookmarks", error });
//   }
// };

// // DELETE /api/bookmarks
// const deleteBookmark = async (req, res) => {
//   const { userId, propertyId } = req.body;
//   try {
//     await removeBookmark(userId, propertyId);
//     return res.status(200).json({ message: "Bookmark removed" });
//   } catch (error) {
//     console.error("Error removing bookmark:", error);
//     return res.status(500).json({ message: "Error removing bookmark", error });
//   }
// };

// module.exports = {
//   bookmarkProperty,
//   getUserBookmarks,
//   deleteBookmark,
// };

// }



// controllers/bookmarkController.js
const { 
  bookmarkProperty, 
  getUserBookmarks, 
  deleteBookmarkProperty 
} = require("../services/bookmarkService");

const bookmark = async (req, res) => {
  const { userId, propertyId } = req.body;
  // Ensure the logged-in user is bookmarking for themselves
  if (req.user.id !== parseInt(userId)) {
    return res.status(403).json({ message: "Forbidden: Cannot bookmark for other users" });
  }
  
  try {
    await bookmarkProperty(userId, propertyId);
    return res.status(201).json({ message: "Property bookmarked" });
  } catch (error) {
    return res.status(409).json({ message: error.message });
  }
};

const fetchBookmarks = async (req, res) => {
  const { userId } = req.params;
  // Ensure the logged-in user is accessing their own bookmarks
  if (req.user.id !== parseInt(userId)) {
    return res.status(403).json({ message: "Forbidden: Cannot access other users' bookmarks" });
  }
  
  try {
    const bookmarks = await getUserBookmarks(userId);
    return res.json(bookmarks);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const deleteBookmark = async (req, res) => {
  const { userId, propertyId } = req.body;
  // Ensure the logged-in user is deleting their own bookmark
  if (req.user.id !== parseInt(userId)) {
    return res.status(403).json({ message: "Forbidden: Cannot delete bookmarks for other users" });
  }
  
  try {
    await deleteBookmarkProperty(userId, propertyId);
    return res.status(200).json({ message: "Bookmark removed" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  bookmark,
  fetchBookmarks,
  deleteBookmark,
};
