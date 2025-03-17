const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { isAdminEmail } = require("../models/adminModel");
const { getUserByEmail } = require("../models/userModel");

const adminLogin = async (req, res) => {
    const { email, password } = req.body;
    const isAdmin = await isAdminEmail(email);

    if (!isAdmin) {
        return res.status(403).json({ message: "Access Denied. Not an Admin." });
    }

    const user = await getUserByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: "admin" }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.json({ token, admin: true });
};

module.exports = { adminLogin };
