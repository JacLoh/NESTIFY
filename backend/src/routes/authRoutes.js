const express = require("express");

const { register, login, resetPassword, changePassword } = require("../controllers/authController");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/resetpw", resetPassword);
router.post("/changepw",changePassword)


module.exports = router;
