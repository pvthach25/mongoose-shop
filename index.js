const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

// ===== Middleware =====
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== View Engine (nếu bạn dùng ejs) =====
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "view"));

// ===== Import Routes =====
const productRoutes = require("./routes/product.route");
const categoryRoutes = require("./routes/category.route");

// ===== Connect MongoDB =====
mongoose.connect("mongodb+srv://vuthachdb_user:abcd1234@cluster0.bhkzthv.mongodb.net/mongoose-shop")
    .then(() => {
        console.log("MongoDB Atlas connected");

        app.use("/api/products", require("./routes/product.route"));
        app.use("/api/categories", require("./routes/category.route"));

        app.listen(3000, () => {
            console.log("Server running at http://localhost:3000");
        });
    })
    .catch(err => console.log("Connection error:", err));
