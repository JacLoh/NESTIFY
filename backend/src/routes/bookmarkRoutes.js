const express = require("express");
<<<<<<< HEAD
const { bookmarkProperty, getUserBookmarks, deleteBookmark } = require("../controllers/bookmarkController");

const router = express.Router();

router.post("/", bookmarkProperty);
router.get("/:userId", getUserBookmarks);
router.delete("/", deleteBookmark);


=======
const { bookmarkProperty, getUserBookmarks } = require("../controllers/bookmarkController");
const { verifyToken } = require("../middleware/authMiddleware");

const router = express.Router();
router.post("/", verifyToken, bookmarkProperty);
router.get("/:userId", verifyToken, getUserBookmarks);
>>>>>>> 5bcf4785a1cfabe2389696d3a1467ffb8bc83915

module.exports = router;
