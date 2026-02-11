const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://vuthachdb_user:abcd1234@cluster0.bhkzthv.mongodb.net/n"
    );
    console.log("MongoDB connected");
  } catch (err) {
    console.log("DB error", err);
  }
};

module.exports = connectDB;