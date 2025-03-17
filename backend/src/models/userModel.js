const pool = require("../config/db");

const createUser = async (firstName, lastName, email, hashedPassword) => {
    console.log("Inserting user into database...");// so i can verify it is being inserted into database.
    const [result] = await pool.query(
        "INSERT INTO users (first_name, last_name, email, password) VALUES (?, ?, ?, ?)",
        [firstName, lastName, email, hashedPassword]
    );
    return result;
};

const getUserByEmail = async (email) => {
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    return rows[0];
};

module.exports = { createUser, getUserByEmail };
