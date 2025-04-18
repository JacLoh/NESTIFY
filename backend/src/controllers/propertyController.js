const {
    createProperty,
    listProperties,
    getPropertyDetails,
    removeProperty,
    updateProperty
} = require("../services/propertyService");
const fs = require("fs");
const path = require("path");

module.exports = {
    create: async (req, res) => {
        const { title, location, price, description, type, latitude, longitude, agent_contact } = req.body;
        const imageFile = req.file;

        if (!title) return res.status(400).json({ message: "Title is required." });
        if (!location) return res.status(400).json({ message: "Location is required." });
        if (!price) return res.status(400).json({ message: "Price is required." });
        if (!description) return res.status(400).json({ message: "Description is required." });
        if (!type) return res.status(400).json({ message: "Type is required." });
        if (latitude === undefined) return res.status(400).json({ message: "Latitude is required." });
        if (longitude === undefined) return res.status(400).json({ message: "Longitude is required." });
        if (!agent_contact) return res.status(400).json({ message: "Agent contact is required." });
        if (!imageFile) return res.status(400).json({ message: "Image is required." });

        try {
            const imageUrl = `/uploads/${imageFile.filename}`;
            const result = await createProperty(title, location, price, description, imageUrl, type, latitude, longitude, agent_contact);
            res.status(201).json({ message: "Property added successfully", propertyId: result.insertId });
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
            const property = await getPropertyDetails(req.params.propertyId);
            if (!property) return res.status(404).json({ message: "Property not found" });

            if (property.image_url) {
                const imagePath = path.join(__dirname, "..", "public", property.image_url);
                if (fs.existsSync(imagePath)) {
                    fs.unlinkSync(imagePath);
                }
            }

            await removeProperty(req.params.propertyId);
            res.json({ message: "Property deleted" });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    update: async (req, res) => {
        try {
            const { title, location, price, description, type, latitude, longitude, agent_contact } = req.body;
            const imageFile = req.file;
            const propertyId = req.params.propertyId;

            if (
                !title || !location || !price || !description || !type ||
                latitude === undefined || longitude === undefined || !imageFile || !agent_contact
            ) {
                return res.status(400).json({ message: "All fields including image and agent contact are required." });
            }

            const property = await getPropertyDetails(propertyId);
            if (!property) {
                return res.status(404).json({ message: "Property not found" });
            }

            if (property.image_url) {
                const oldImagePath = path.join(__dirname, "..", "public", property.image_url);
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }

            const imageUrl = `/uploads/${imageFile.filename}`;
            await updateProperty(propertyId, title, location, price, description, imageUrl, type, latitude, longitude, agent_contact);
            res.json({ message: "Property updated" });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
};
