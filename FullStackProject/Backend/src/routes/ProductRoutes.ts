import {Router} from "express";
import {addProduct, getAllProducts,getProductById,editProduct,patchProduct, removeProduct,  getInventory,  getProductsByCategoryController} from "../controllers/ProductController.js";
import {authenticateUser,authorizeUser} from "../Middleware/AuthMiddleware.js";
import { validate } from "../Middleware/ValidationMiddleware.js";
import { addProductSchema, editProductSchema, patchProductSchema } from "../validations/productValidation.js";
const router=Router();

router.get("/",authenticateUser,getAllProducts);
router.get("/inventory",authenticateUser,authorizeUser("admin"),getInventory);

router.get("/:id",authenticateUser, getProductById);
router.get("/category/:categoryName", authenticateUser, getProductsByCategoryController);

router.post("/", authenticateUser, authorizeUser("admin"),validate(addProductSchema),addProduct);
router.put("/:id", authenticateUser, authorizeUser("admin"), validate(editProductSchema), editProduct);
router.patch("/:id", authenticateUser, authorizeUser("admin"), validate(patchProductSchema),patchProduct);
router.delete("/:id", authenticateUser, authorizeUser("admin"), removeProduct);

export default router;