const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getUserByEmail, createUser, isAdminEmail } = require("../repositories/userRepository");

const registerUser = async (firstName, lastName, email, password) => {
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
        throw new Error("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const isAdmin = await isAdminEmail(email);
    const role = isAdmin ? "admin" : "user";

    await createUser(firstName, lastName, email, hashedPassword, role);
    return role;
};

const loginUser = async (email, password) => {
    const user = await getUserByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
        throw new Error("Invalid email or password");
    }

    const isAdmin = await isAdminEmail(email);
    const role = isAdmin ? "admin" : "user";
    const token = jwt.sign(
        { id: user.id, email: user.email, role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    return { token, role, userId: user.id };
};

module.exports = { registerUser, loginUser };
