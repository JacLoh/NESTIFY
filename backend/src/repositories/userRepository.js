const pool = require("../config/db");

const createUser = async (firstName, lastName, email, hashedPassword, role) => {
    const [result] = await pool.query(
        "INSERT INTO users (first_name, last_name, email, password, role) VALUES (?, ?, ?, ?, ?)",
        [firstName, lastName, email, hashedPassword, role]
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

module.exports = { createUser, getUserByEmail, isAdminEmail };
