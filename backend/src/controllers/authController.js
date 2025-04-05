const { registerUser, loginUser } = require("../services/authService");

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

module.exports = { register, login };
