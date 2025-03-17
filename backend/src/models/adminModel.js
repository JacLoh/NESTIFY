const pool = require("../config/db");

const isAdminEmail = async (email) => {
    const [rows] = await pool.query("SELECT * FROM admins WHERE email = ?", [email]);
    return rows.length > 0;
};

module.exports = { isAdminEmail };
