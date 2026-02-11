const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  name: String,
  parent_category_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    default: null
  }
});

module.exports = mongoose.model("Category", categorySchema);