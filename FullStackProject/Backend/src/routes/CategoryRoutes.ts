
import { Router } from "express";
import {
  getCategories,
  addCategory,
  editCategory,
  removeCategory,
} from "../controllers/CategoryController.js";
import {
  authenticateUser,
  authorizeUser,
} from "../Middleware/AuthMiddleware.js";
import { validate } from "../Middleware/ValidationMiddleware.js";
import {
  addCategorySchema,
  editCategorySchema
} from "../validations/categoryValidation.js";
const router = Router();

router.get("/", authenticateUser, getCategories);
router.post("/", authenticateUser, authorizeUser("admin"), validate(addCategorySchema), addCategory);
router.put("/:id", authenticateUser, authorizeUser("admin"), validate(editCategorySchema),editCategory);
router.delete("/:id", authenticateUser, authorizeUser("admin"), removeCategory);

export default router;
