const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { createUser, getUserByEmail } = require("../models/userModel");

const register = async (req, res) => {
    const { firstName, lastName, email, password } = req.body;
    console.log("Received register request:", req.body);
    const hashedPassword = await bcrypt.hash(password, 10);

    try {
        await createUser(firstName, lastName, email, hashedPassword);
        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error registering user", error });
    }
};

const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await getUserByEmail(email);

    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ token, userId: user.id });
};

module.exports = { register, login };
