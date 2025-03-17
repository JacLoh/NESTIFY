const express = require("express");
const { createProperty, listProperties, getPropertyDetails, removeProperty } = require("../controllers/propertyController");
const { verifyAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", listProperties); 
router.get("/:propertyId", getPropertyDetails);
router.post("/", verifyAdmin, createProperty);
router.delete("/:propertyId", verifyAdmin, removeProperty);

module.exports = router;
