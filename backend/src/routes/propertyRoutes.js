const express = require("express");
const {
  create,
  list,
  get,
  remove,
  update
} = require("../controllers/propertyController");

const { verifyAdmin } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.get("/", list);
router.get("/:propertyId", get);
router.post("/", verifyAdmin, upload.single("image"), create);
router.put("/:propertyId", verifyAdmin, upload.single("image"), update); 
router.delete("/:propertyId", verifyAdmin, remove);

module.exports = router;
