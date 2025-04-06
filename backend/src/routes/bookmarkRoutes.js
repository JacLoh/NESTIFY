// const express = require("express");
// const {
//   bookmark,
//   fetchBookmarks,
//   deleteBookmark,
// } = require("../controllers/bookmarkController");
// const { verifyToken } = require("../middleware/authMiddleware");

// const router = express.Router();

// router.post("/", verifyToken, bookmark);
// router.get("/:userId", verifyToken, fetchBookmarks);
// router.delete("/", verifyToken, deleteBookmark);

// module.exports = router;

// backend/src/routes/bookmarkRoutes.js
const express = require("express");
const { bookmark, fetchBookmarks, deleteBookmark } = require("../controllers/bookmarkController");
const { verifyToken } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", verifyToken, bookmark);
router.get("/:userId", verifyToken, fetchBookmarks);
router.delete("/", verifyToken, deleteBookmark);

module.exports = router;

