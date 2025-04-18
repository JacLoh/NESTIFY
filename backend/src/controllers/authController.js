
const bcrypt = require("bcryptjs");
const { registerUser, loginUser, updateUserPassword } = require("../services/authService");
const { getUserByEmail } = require("../repositories/userRepository");


const register = async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;
        const role = await registerUser(firstName, lastName, email, password);
        res.status(201).json({ message: `User registered as ${role}` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { token, role } = await loginUser(email, password);
    return res
      .status(200)
      .json({ token, role, message: "Successfully logged in" });
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }
};


const resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;
   
    const user = await getUserByEmail(email);
    if (!user) {
        return res.status(404).json({ message: "User not found." });
    }
    console.log("Reset request:", email); 
    await updateUserPassword(email, newPassword);
    res.json({ message: "Password has been reset successfully." });
  } catch (error) {
    console.error("Reset password error:", error.message); 
    res.status(400).json({ message: error.message });
  }
};

const changePassword= async(req,res) => {
  try {
    const { email, oldPassword, newPassword, confirmNewPassword } = req.body;
  
    const user = await getUserByEmail(email);
    if (!user) {
        return res.status(404).json({ message: "User not found." });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
        return res.status(400).json({ message: "Old password is incorrect." });
    }

 
    await updateUserPassword(email, newPassword);
    res.json({ message: "Password changed successfully." });
  } catch (error) {
    console.error("Change password error:", error.message);
    res.status(500).json({ message: error.message });
  }
};


module.exports = { register, login, resetPassword, changePassword };

