const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,   // ✅ fixed
  },
  email: {
    type: String,
    required: true,   // ✅ fixed
    unique: true,
  },
  password: {
    type: String,
    required: true,   // ✅ fixed
  },
  role: {
    type: String,
    enum: ['user', 'artist'],
    default: "user",
  },
})

const userModel = mongoose.model("User", userSchema);

module.exports = userModel;