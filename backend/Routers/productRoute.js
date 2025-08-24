const express = require("express");
const router = express.Router();
const productService = require("../Services/productService");

router.get("/getProducts", productService.getAllProducts);

router.get("/getCategories", productService.getAllCategories);

router.get("/getProductStock/:product_serialNumber", productService.getProductQuantity);

module.exports = router;
