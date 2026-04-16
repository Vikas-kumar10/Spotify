const mongoose = require("mongoose");

const musicSchema = new mongoose.Schema({
  uri: {
    type: String,
    required: true, // ✅ fixed
  },
  title: {
    type: String,
    required: true, // ✅ fixed
  },
  artist: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true, // ✅ fixed
  },
});

const musicModel = mongoose.model("music", musicSchema);

module.exports = musicModel;