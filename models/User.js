const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  email: String,
  role: { type: String, default: "student" },
  progress: { type: Number, default: 0 }
});

module.exports = mongoose.model("User", UserSchema);
