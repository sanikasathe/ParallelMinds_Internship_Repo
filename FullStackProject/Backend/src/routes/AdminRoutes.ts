import { Router } from "express";
import {getOrders,getCustomers} from "../controllers/AdminController.js";
import {authenticateUser,authorizeUser} from "../Middleware/AuthMiddleware.js";

const router = Router();

router.get(
  "/orders",
  authenticateUser,
  authorizeUser("admin"),
  getOrders
);

router.get(
  "/customers",
  authenticateUser,
  authorizeUser("admin"),
  getCustomers
);

export default router;