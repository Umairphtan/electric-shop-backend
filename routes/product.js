// routes/productRoutes.js
const express = require("express");
const {
    createProduct,
    getProductsByCategory,
} = require("../controlers/product");

const router = express.Router();

// createProduct

router.post("/create", createProduct);

// dybnamic route>
router.get("/category/:category", getProductsByCategory);


module.exports = router;
