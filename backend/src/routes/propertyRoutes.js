const express = require("express");
const {
    create,
    list,
    get,
    remove,
    update
} = require("../controllers/propertyController");

const { verifyAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", list);
router.get("/:propertyId", get);
router.post("/", verifyAdmin, create);
router.delete("/:propertyId", verifyAdmin, remove);
router.put("/:propertyId", verifyAdmin, update);

module.exports = router;
