import express from "express";
import Products from "../models/Products.js";

const productsRoutes = express.Router();


productsRoutes.get("/products", async (req, res) => {
    try {
        const products = await Products.find();
        res.status(200).json(products);
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});


productsRoutes.get("/products/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const product = await Products.findById({_id: id});
        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.status(200).json(product);
    } catch (error) {
        console.error("Error fetching product:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

export default productsRoutes;
