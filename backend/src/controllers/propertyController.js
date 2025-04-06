const {
    createProperty,
    listProperties,
    getPropertyDetails,
    removeProperty,
    updateProperty
} = require("../services/propertyService");

module.exports = {
    create: async (req, res) => {
        const { title, location, price, description, imageUrl, type, latitude, longitude } = req.body;
        if (!title || !location || !price || !description || !imageUrl || !type ||
            latitude === undefined || longitude === undefined) {
            return res.status(400).json({ message: "All fields are required." });
        }

        try {
            const result = await createProperty(title, location, price, description, imageUrl, type, latitude, longitude);
            res.status(201).json({ message: "Property added", propertyId: result.insertId });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    list: async (req, res) => {
        try {
            const properties = await listProperties(req.query);
            res.json(properties);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    get: async (req, res) => {
        try {
            const property = await getPropertyDetails(req.params.propertyId);
            if (!property) return res.status(404).json({ message: "Property not found" });
            res.json(property);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    remove: async (req, res) => {
        try {
            await removeProperty(req.params.propertyId);
            res.json({ message: "Property deleted" });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    update: async (req, res) => {
        try {
            const { title, location, price, description, imageUrl, type, latitude, longitude } = req.body;
            await updateProperty(req.params.propertyId, title, location, price, description, imageUrl, type, latitude, longitude);
            res.json({ message: "Property updated" });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
};
