const pool = require("../config/db");
const bcrypt=require("bcryptjs");

const createUser = async (firstName, lastName, email, hashedPassword, role) => {
    const [result] = await pool.query(
        "INSERT INTO users (first_name, last_name, email, password) VALUES (?, ?, ?, ?)",//removed role
        [firstName, lastName, email, hashedPassword]
    );
    return result;
};

const getUserByEmail = async (email) => {
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    return rows[0];
};

const isAdminEmail = async (email) => {
    const [rows] = await pool.query("SELECT * FROM admins WHERE email = ?", [email]);
    return rows.length > 0;
};

// Update password logic
const updatePassword = async (email, hashedPassword) => {
    const [result] = await pool.query(
        "UPDATE users SET password = ? WHERE email = ?",
        [hashedPassword, email]
    );
    if (result.affectedRows === 0) {
        throw new Error("No password was updated. Please check the email or try again.");
    }
    return { success: true, message: "Password updated successfully." };
};

module.exports = { createUser, getUserByEmail, isAdminEmail, updatePassword };