const { registerUser, loginUser, updateUserPassword } = require("../services/authService");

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
        const data = await loginUser(email, password);
        res.json(data);
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
};

const resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    console.log("Reset request:", email); // ← log incoming email
    await updateUserPassword(email, newPassword);
    res.json({ message: "Password has been reset successfully." });
  } catch (error) {
    console.error("Reset password error:", error.message); // ← catch real issue
    res.status(400).json({ message: error.message });
  }
};


module.exports = { register, login, resetPassword };
