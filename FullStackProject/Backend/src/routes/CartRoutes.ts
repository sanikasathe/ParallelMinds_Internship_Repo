
import { Router } from "express";
import {
  addCartItem,
  viewCart,
  updateCartItem,
  deleteCartItemById
} from "../controllers/CartController.js";
import {
  authenticateUser,
  authorizeUser
} from "../Middleware/AuthMiddleware.js";

import { validate } from "../Middleware/ValidationMiddleware.js";
import {
  addCartSchema,
  updateCartSchema
} from "../validations/cartValidation.js";
const router = Router();

router.post("/", authenticateUser, authorizeUser("customer"), validate(addCartSchema), addCartItem);
router.get("/", authenticateUser, authorizeUser("customer"), viewCart);
router.put("/:id", authenticateUser, authorizeUser("customer"), validate(updateCartSchema), updateCartItem);
router.delete("/:id", authenticateUser, authorizeUser("customer"), deleteCartItemById);

export default router;
