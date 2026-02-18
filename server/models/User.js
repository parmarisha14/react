const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  fullName: String,
  email: { type: String, unique:true },
  dob: String,
  phone: String,
  password: String
});

const userModel = mongoose.model("users", userSchema);
module.exports = userModel;
