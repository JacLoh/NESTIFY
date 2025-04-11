// const express = require("express");
// const multer = require("multer");
// const path = require("path");
// const propertyController = require("../controllers/propertyController");
// const {
//     create,
//     list,
//     get,
//     remove,
//     update
// } = require("../controllers/propertyController");

// const { verifyAdmin } = require("../middleware/authMiddleware");
// const upload = require("../middleware/uploadMiddleware");

// // const express = require("express");
// const router = express.Router();

// router.get("/", list);
// router.get("/:propertyId", get);
// router.post("/", verifyAdmin, upload.single("image"), create);
// router.delete("/:propertyId", verifyAdmin, remove);
// router.put("/:propertyId", verifyAdmin, update);

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, path.join(__dirname, "../public/uploads")),
//   filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
// });
// const upload = multer({ storage });

// router.post("/api/properties", upload.single("image"), propertyController.create);

// module.exports = router;

const express = require("express");
const router = express.Router();
const path = require("path");
const multer = require("multer");
const propertyController = require("../controllers/propertyController");
const { verifyAdmin } = require("../middleware/authMiddleware");

// ✅ Define multer storage (do this only here)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../public/uploads")),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// ✅ Define routes cleanly
router.get("/", propertyController.list);
router.get("/:propertyId", propertyController.get);
router.post("/", verifyAdmin, upload.single("image"), propertyController.create);
router.delete("/:propertyId", verifyAdmin, propertyController.remove);
router.put("/:propertyId", verifyAdmin, upload.single("image"), propertyController.update);

module.exports = router;
