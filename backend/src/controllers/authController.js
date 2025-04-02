const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { createUser, getUserByEmail } = require("../models/userModel");

const { isAdminEmail } = require("../models/adminModel");

const register = async (req, res) => {
    const { firstName, lastName, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    try {
        const isAdmin = await isAdminEmail(email);
        const role = isAdmin ? "admin" : "user";

        // Check if email already exists
        const existingUser = await getUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }

        await createUser(firstName, lastName, email, hashedPassword, role);
        res.status(201).json({ message: `User registered as ${role}` });
    } catch (error) {
        console.error("Registration Error:", error); 
        res.status(500).json({ 
            message: "Error registering user", 
            error: error.sqlMessage || error.message || error 
        });
    }
    
};


const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await getUserByEmail(email);
    const isAdmin = await isAdminEmail(email);

    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: "Invalid email or password" });
    }

    const role = isAdmin ? "admin" : "user";
    const token = jwt.sign({ id: user.id, email: user.email, role }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.json({ token, role, userId: user.id });
};


module.exports = { register, login };
