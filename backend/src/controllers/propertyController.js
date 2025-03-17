const { addProperty, getAllProperties, getPropertyById, deleteProperty } = require("../models/propertyModel");

const createProperty = async (req, res) => {
    const { title, location, price, description, imageUrl, type } = req.body;

    try {
        const result = await addProperty(title, location, price, description, imageUrl, type);
        res.status(201).json({ message: "Property added successfully", propertyId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: "Error adding property", error });
    }
};

const listProperties = async (req, res) => {
    try {
        const filters = {
            location: req.query.location,
            minPrice: req.query.minPrice,
            maxPrice: req.query.maxPrice,
            type: req.query.type
        };
        const properties = await getAllProperties(filters);
        res.json(properties);
    } catch (error) {
        res.status(500).json({ message: "Error fetching properties", error });
    }
};

const getPropertyDetails = async (req, res) => {
    const { propertyId } = req.params;

    try {
        const property = await getPropertyById(propertyId);
        if (!property) return res.status(404).json({ message: "Property not found" });
        res.json(property);
    } catch (error) {
        res.status(500).json({ message: "Error fetching property details", error });
    }
};

const removeProperty = async (req, res) => {
    const { propertyId } = req.params;

    try {
        await deleteProperty(propertyId);
        res.json({ message: "Property deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting property", error });
    }
};

module.exports = { createProperty, listProperties, getPropertyDetails, removeProperty };
