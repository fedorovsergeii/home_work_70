import express from "express";
import Basket from "../models/Basket.js";

const basketRoutes = express.Router();

basketRoutes.get("/basket", async (req, res) => {

  try {
    const sessionID = req.session.id;
    const basket = await Basket.find({sessionID});
    res.json({ basket });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch basket" });
  }
});

basketRoutes.get("/basket_total", async (req, res) => {
  try {
    const sessionID = req.session.id;
    const basket = await Basket.find({sessionID});
    const total = basket.reduce((sum, item) => sum + item.price * item.quantity, 0);
    res.json(total);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch basket" });
  }
});

basketRoutes.get("/basket_count", async (req, res) => {
  try {
    const sessionID = req.session.id;
    const count = await Basket.countDocuments(sessionID);
    res.json(count);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch basket count" });
  }
});

basketRoutes.post("/basket", async (req, res) => {
  const {_id, id, name, name_en, price, image, userId } = req.body;
  if (!id || !name || !name_en || !price) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const sessionID = req.session.id;
    const existing = await Basket.findOne({itemId: _id, sessionID: sessionID});

    if (existing) {
      existing.quantity += 1;
      await existing.save();
    } else {
      await Basket.create({
        id,
        name,
        name_en,
        price,
        image,
        quantity: 1,
        userId,
        sessionID,
        itemId: _id
      });
    }

    res.status(200).json({ message: "Item added to basket" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add item" });
  }
});

basketRoutes.patch("/basket/increase/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await Basket.findByIdAndUpdate({_id: id }, { $inc: { quantity: 1 } });
    res.json({ message: "Quantity increased" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to increase quantity" });
  }
});

basketRoutes.patch("/basket/decrease/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const item = await Basket.findById(id);

    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }

    if (item.quantity > 1) {
      item.quantity -= 1;
      await item.save();
      res.json({ message: "Quantity decreased" });
    } else {
      await Basket.findByIdAndDelete(req.params.id);
      res.json({ message: "Item removed" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to decrease quantity" });
  }
});

basketRoutes.delete("/basket/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await Basket.findByIdAndDelete({_id: id});
    res.json({ message: "Item deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete item" });
  }
});

basketRoutes.delete("/basket", async (req, res) => {
  try {
    const sessionID = req.session.id;
    await Basket.deleteMany({sessionID});
    res.json({ message: "Basket cleared" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to clear basket" });
  }
});

export default basketRoutes;