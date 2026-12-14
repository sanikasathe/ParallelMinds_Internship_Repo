
import { Router } from "express";
import { addOrder, getOrders,getAdminDashboard } from "../controllers/OrderController.js";
import {
  authenticateUser,
  authorizeUser
} from "../Middleware/AuthMiddleware.js";
import { validate } from "../Middleware/ValidationMiddleware.js";
import { addOrderSchema } from "../validations/OrderValidation.js";
const router = Router();

router.post("/", authenticateUser, authorizeUser("customer"), validate(addOrderSchema), addOrder);
router.get("/", authenticateUser, getOrders);
router.get(
  "/admin/dashboard",
  authenticateUser,
  authorizeUser("admin"),
  getAdminDashboard
);

export default router;
