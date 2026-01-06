// controllers/productController.js
const Product = require("../modals/product");

// CREATE PRODUCT
const createProduct = async (req, res) => {
    try {
        const { name, price, category, description, image } = req.body;

        if (!name || !price || !category) {
            return res.status(400).json({
                message: "Name, price and category are required",
            });
        }

        const product = await Product.create({
            name,
            price,
            category,
            description,
            image,
        });

        res.status(201).json({
            message: "Product created successfully",
            product,
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
};

const getProductsByCategory = async (req, res) => {
    try {
        let category = req.params.category;

        // 🔥 URL slug → DB format
        category = category
            .replace(/-/g, " ")   // led-light → led light
            .toLowerCase();       // case insensitive

        const products = await Product.find({
            category: { $regex: `^${category}$`, $options: "i" },
        });

        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};



module.exports = {
    createProduct,
    getProductsByCategory,
};
