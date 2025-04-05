const express = require("express");
const { bookmarkProperty, getUserBookmarks, deleteBookmark } = require("../controllers/bookmarkController");

const router = express.Router();

router.post("/", bookmarkProperty);
router.get("/:userId", getUserBookmarks);
router.delete("/", deleteBookmark);



module.exports = router;
