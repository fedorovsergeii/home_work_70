import express from "express";
import Order from "../models/Order.js";
import basket from "../models/Basket.js";

const orderRoutes = express.Router();


orderRoutes.post("/order", async (req, res) => {
    try {
        const {  username, email, amount, items, city, branch, comment,  } = req.body;

        if( !username || !email || !amount || !city || !branch ) {
            return res.status(400).json({ error: "All fields are required" });
        }

        const lastOrder = await Order.findOne().sort({ orderId: -1 }).limit(1);
        const nextOrderId = lastOrder?.orderId ? lastOrder.orderId + 1 : 10001;
        const newOrder = new Order({
            orderId: nextOrderId,
            username,
            email,
            amount,
            items,
            city,
            branch,
            comment
        });
        await newOrder.save();


        req.body.items.map(async (item) => {
            try {
              await basket.deleteOne({ _id: item.basket_id});
            } catch (err) {
                console.error(`Error removing item ${item.name} from basket:`, err);
            }

        });

        res.status(201).json({
            message: "Order created successfully",
            success: true,
            orderId: newOrder.orderId });
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});


export default orderRoutes;
