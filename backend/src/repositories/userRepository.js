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

const updatePassword = async (email, newPassword) => {
    try {
        const user = await getUserByEmail(email);
        if (!user) {
            throw new Error("Email not found");
        }

        const hashednewPassword = await bcrypt.hash(newPassword, 10);
        const [result] = await pool.query("UPDATE users SET password = ? WHERE email = ?", [hashednewPassword, email]);
        
        if (result.affectedRows === 0) {
            throw new Error("No password was updated. Please check the email or try again.");
        }

        return { success: true, message: "Password updated successfully." }; // Returning success
    } catch (err) {
        return { success: false, message: "Error updating password: " + err.message }; // Returning error
    }
};

module.exports = { createUser, getUserByEmail, isAdminEmail, updatePassword };