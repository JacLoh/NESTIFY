const express = require("express");
const {
  create,
  list,
  get,
  remove,
  update
} = require("../controllers/propertyController");

const router = express.Router();
const path = require("path");
const multer = require("multer");
const propertyController = require("../controllers/propertyController");
const { verifyAdmin } = require("../middleware/authMiddleware");


const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../public/uploads")),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

router.get("/", list);
router.get("/:propertyId", get);
router.post("/", upload.single("image"), verifyAdmin, create);

router.put("/:propertyId", verifyAdmin, upload.single("image"), update); 
router.delete("/:propertyId", verifyAdmin, remove);


module.exports = router;
