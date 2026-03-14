const express = require("express");
const router = express.Router();

const { 
  createImage,
  getAllImages,
  getImageById,
  updateImage,
  deleteImage
} = require("../controller/imageController");

const upload = require("../middleware/upload");


// create image
router.post("/", upload.single("image"), createImage);

// get all images
router.get("/", getAllImages);

// get image by id
router.get("/:id", getImageById);

// update image
router.put("/:id", upload.single("image"), updateImage);

// delete image
router.delete("/:id", deleteImage);

module.exports = router;


