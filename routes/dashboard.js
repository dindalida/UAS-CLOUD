const express = require("express");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", auth, (req, res) => {
  res.json({ message: "Selamat datang di Dashboard Inventori 🌸" });
});

module.exports = router;
