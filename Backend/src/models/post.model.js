const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  image: String,
  caption: String,
});



const post = mongoose.model("post", postSchema);
module.exports = post;
