const express = require("express");
const router = express.Router();
const productController = require("../controllers/product.controller");

// GET all
router.get("/", productController.getAllProducts);

// GET by id
router.get("/:id", productController.getProductById);

// POST
router.post("/", productController.createProduct);

// PUT
router.put("/:id", productController.updateProduct);

// DELETE
router.delete("/:id", productController.deleteProduct);

module.exports = router;
