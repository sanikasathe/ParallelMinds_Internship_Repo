import { Router } from "express";
import { signupUser, loginUser } from "../controllers/AuthController.js";
import { validate } from "../Middleware/ValidationMiddleware.js";
import { signupSchema, loginSchema } from "../validations/authValidation.js";

const router = Router();

router.post("/signup", validate(signupSchema), signupUser);
router.post("/login", validate(loginSchema), loginUser);

export default router;