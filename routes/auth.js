const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

/* REGISTER */
router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  const cek = await User.findOne({ email });
  if (cek) return res.status(400).json({ message: "User sudah ada" });

  const hash = await bcrypt.hash(password, 10);
  await new User({ email, password: hash }).save();

  res.json({ message: "Register berhasil" });
});

/* LOGIN */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "User tidak ditemukan" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ message: "Password salah" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({ token });
});

/* GANTI PASSWORD */
router.post("/change-password", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  const ok = await bcrypt.compare(req.body.oldPassword, user.password);
  if (!ok) return res.status(400).json({ message: "Password lama salah" });

  user.password = await bcrypt.hash(req.body.newPassword, 10);
  await user.save();

  res.json({ message: "Password berhasil diganti" });
});

module.exports = router;
