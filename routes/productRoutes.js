const express = require("express");
const router = express.Router();
const { upload } = require("../cloudinary/cloudinary");

const controller = require("../controllers/productController");

router.get("/", controller.getProducts);
router.post("/", upload.single("image"), controller.createProduct);
router.put("/:id", upload.single("image"), controller.updateProduct);
router.delete("/:id", controller.deleteProduct);

module.exports = router;