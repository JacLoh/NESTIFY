const express = require("express");
const { bookmarkProperty, getUserBookmarks } = require("../controllers/bookmarkController");

const router = express.Router();
router.post("/", bookmarkProperty);
router.get("/:userId", getUserBookmarks);

module.exports = router;
