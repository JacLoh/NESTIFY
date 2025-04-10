const express = require("express");
const { register, login, resetPassword, changePassword } = require("../controllers/authController");
const { registerValidation, loginValidation } = require("../middleware/validateAuth"); 

const router = express.Router();

router.post("/register", registerValidation, register);
router.post("/login", loginValidation, login);
router.post("/resetpw", resetPassword);
router.post("/changepw", changePassword);

module.exports = router;
