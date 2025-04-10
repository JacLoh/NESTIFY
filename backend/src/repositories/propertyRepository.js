const pool = require("../config/db");

const addProperty = async (...args) => {
    const [result] = await pool.query(
        "INSERT INTO properties (title, location, price, description, image_url, type, latitude, longitude, agent_contact) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        args
    );
    return result;
};

const getAllProperties = async (filters) => {
    let query = "SELECT * FROM properties WHERE 1=1";
    const values = [];

    if (filters.location) {
        query += " AND location = ?";
        values.push(filters.location);
    }
    if (filters.minPrice) {
        query += " AND price >= ?";
        values.push(filters.minPrice);
    }
    if (filters.maxPrice) {
        query += " AND price <= ?";
        values.push(filters.maxPrice);
    }
    if (filters.type) {
        query += " AND type = ?";
        values.push(filters.type);
    }

    query += " ORDER BY created_at DESC";
    const [rows] = await pool.query(query, values);
    return rows;
};

const getPropertyById = async (id) => {
    const [rows] = await pool.query("SELECT * FROM properties WHERE id = ?", [id]);
    return rows[0];
};

const deleteProperty = async (id) => {
    await pool.query("DELETE FROM properties WHERE id = ?", [id]);
};

const updatePropertyById = async (id, ...args) => {
    await pool.query(
        "UPDATE properties SET title=?, location=?, price=?, description=?, image_url=?, type=?, latitude=?, longitude=?, agent_contact=? WHERE id=?",
        [...args, id]
    );
};

module.exports = { addProperty, getAllProperties, getPropertyById, deleteProperty, updatePropertyById };
