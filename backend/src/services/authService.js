const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getUserByEmail, createUser, isAdminEmail, updatePassword } = require("../repositories/userRepository");

const registerUser = async (firstName, lastName, email, password) => {
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
        throw new Error("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const isAdmin = await isAdminEmail(email);
    const role = isAdmin ? "admin" : "user";

    await createUser(firstName, lastName, email, hashedPassword,role);
    return role;
};

const loginUser = async (email, password) => {
    const user = await getUserByEmail(email);
    if (!user){
        throw new Error("User not found");
    }
    if(!(await bcrypt.compare(password, user.password))){
        throw new Error ("Invalid credentials");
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

const updateUserPassword = async (email, newPassword) => {
    try {
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        return await updatePassword(email, hashedPassword);
      } catch (err) {
        throw new Error (err.message);
      }
};

module.exports = { registerUser, loginUser, updateUserPassword };
