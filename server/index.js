const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const userModel = require("./models/User");

const app = express();
const port = 3000;


app.use(express.json());
app.use(cors());


app.post("/register", async (req, res) => {
  try {
    const user = await userModel.create(req.body);
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email, password });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    res.json({ message: "Login successful", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


mongoose.connect('mongodb://localhost:27017/waterSupplyApp')
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("MongoDB Connection Error:", err));


const clientBuildPath = path.join(__dirname, "../client/dist");
app.use(express.static(clientBuildPath));


app.use((req, res, next) => {
 
  if (req.path.startsWith("/register") || req.path.startsWith("/login")) return next();
  
  res.sendFile(path.join(clientBuildPath, "index.html"));
});


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
