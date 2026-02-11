const express = require("express");
const router = express.Router();
const Category = require("../models/category.model");

/**
 * GET /categories
 * Lấy danh sách category + category con
 */
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find({ parent_category_id: null }).lean();

    const getChildren = async (parentId) => {
      const children = await Category.find({ parent_category_id: parentId }).lean();
      for (let child of children) {
        child.children = await getChildren(child._id);
      }
      return children;
    };

    for (let category of categories) {
      category.children = await getChildren(category._id);
    }

    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * PUT /categories/:id
 * Sửa category theo id
 */
router.put("/:id", async (req, res) => {
  try {
    const { name, parent_category_id } = req.body;

    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category không tồn tại" });
    }

    if (name !== undefined) category.name = name;
    if (parent_category_id !== undefined)
      category.parent_category_id = parent_category_id;

    await category.save();

    res.json({
      message: "Cập nhật category thành công",
      data: category,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

// POST /categories
router.post("/", async (req, res) => {
  try {
    const { name, parent_category_id } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Tên category là bắt buộc" });
    }

    const category = new Category({
      name,
      parent_category_id: parent_category_id || null,
    });

    await category.save();

    res.status(201).json({
      message: "Tạo category thành công",
      data: category,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /categories
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /categories/:id
router.delete("/:id", async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
      return res.status(404).json({ message: "Category không tồn tại" });
    }

    res.json({ message: "Xóa category thành công" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});