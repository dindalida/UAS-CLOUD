const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// middleware
app.use(express.json());
app.use(express.static("public"));

// koneksi database
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Database terhubung"))
  .catch(err => console.log("❌ DB error:", err));

// routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/items", require("./routes/items")); // ⬅️ PENTING: items (jamak)
app.use("/api/dashboard", require("./routes/dashboard"));

// server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di port ${PORT}`);
});
