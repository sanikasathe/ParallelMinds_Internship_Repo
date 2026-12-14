
import type { Request, Response } from "express";
import {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../models/CategoryModel.js";

export async function getCategories(req: Request, res: Response) {
  try {
    const categories = await getAllCategories();
    res.status(200).json({
  statusCode: 200,
  message: "Categories fetched successfully",
  data: categories,
});
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch categories" });
  }
}

export async function addCategory(req: Request, res: Response) {
  try {
    const { category_name } = req.body;

    if (!category_name || !category_name.trim()) {
      res.status(400).json({ message: "Category name is required" });
      return;
    }

    const category = await createCategory(category_name.trim());
res.status(201).json({
  statusCode: 201,
  message: "Category created successfully",
  data: category,
});
  } catch (error) {
    res.status(500).json({ message: "Failed to add category" });
  }
}

export async function editCategory(req: Request, res: Response) {
  try {
    const category_id = Number(req.params.id);
    const { category_name } = req.body;

    if (!Number.isInteger(category_id) || category_id <= 0) {
      res.status(400).json({ message: "Invalid category ID" });
      return;
    }

    if (typeof category_name !== "string" || !category_name.trim()) {
      res.status(400).json({ message: "Category name is required" });
      return;
    }

    const category = await updateCategory(category_id, category_name.trim());

    if (!category) {
      res.status(404).json({ message: "Category not found" });
      return;
    }

  res.status(200).json({
  statusCode: 200,
  message: "Category updated successfully",
  data: category,
});
  } catch (error) {
    res.status(500).json({ message: "Failed to update category" });
  }
}

export async function removeCategory(req: Request, res: Response) {
  try {
    const category_id = Number(req.params.id);

    if (!Number.isInteger(category_id) || category_id <= 0) {
      res.status(400).json({ message: "Invalid category ID" });
      return;
    }

    const category = await deleteCategory(category_id);

    if (!category) {
      res.status(404).json({ message: "Category not found" });
      return;
    }

   res.status(200).json({
  statusCode: 200,
  message: "Category deleted successfully",
  data: category,
});
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete category. It may be used by existing products.",
    });
  }
}
