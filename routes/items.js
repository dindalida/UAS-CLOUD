const express = require("express");
const router = express.Router();
const Item = require("../models/Item");
const auth = require("../middleware/auth");

/* GET semua item */
router.get("/", auth, async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

/* TAMBAH item */
router.post("/", auth, async (req, res) => {
  const item = new Item({
    name: req.body.name,
    price: req.body.price,
    stock: req.body.stock
  });

  await item.save();
  res.json(item);
});

/* UPDATE item */
router.put("/:id", auth, async (req, res) => {
  const updated = await Item.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

/* HAPUS item */
router.delete("/:id", auth, async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ message: "Item dihapus" });
});

module.exports = router;
