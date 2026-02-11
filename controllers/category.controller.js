const Category = require("../models/category.model");
const Product = require("../models/product.model");

// Thêm category
exports.createCategory = async (req, res) => {
  const data = await Category.create(req.body);
  res.json(data);
};

// Lấy category + category con
exports.getCategories = async (req, res) => {
  const data = await Category.aggregate([
    {
      $lookup: {
        from: "categories",
        localField: "_id",
        foreignField: "parent_category_id",
        as: "children"
      }
    },
    { $match: { parent_category_id: null } }
  ]);
  res.json(data);
};

// Xóa category có điều kiện
exports.deleteCategory = async (req, res) => {
  const { id } = req.params;

  const hasProduct = await Product.findOne({ categories_id: id });
  const hasChild = await Category.findOne({ parent_category_id: id });

  if (hasProduct || hasChild) {
    return res.json({ message: "Không thể xóa category" });
  }

  await Category.findByIdAndDelete(id);
  res.json({ message: "Đã xóa category" });
};

const Category = require("../models/category.model");

exports.createCategory = async (req, res) => {
  try {
    const { name, parent_category_id } = req.body;

    const category = await Category.create({
      name,
      parent_category_id: parent_category_id || null
    });

    res.json(category);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};