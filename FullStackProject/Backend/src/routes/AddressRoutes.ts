
import { Router } from "express";
import { addAddress, getAddresses,updateAddress,deleteAddress} from "../controllers/AddressController.js";
import { authenticateUser ,  authorizeUser} from "../Middleware/AuthMiddleware.js";
import { validate } from "../Middleware/ValidationMiddleware.js";
import {
  addAddressSchema,
  updateAddressSchema
} from "../validations/addressValidation.js";

const router = Router();

router.post("/", authenticateUser, authorizeUser("customer"), validate(addAddressSchema), addAddress);
router.get("/", authenticateUser, authorizeUser("customer"), getAddresses);
router.put("/:address_id", authenticateUser, authorizeUser("customer"), validate(updateAddressSchema), updateAddress);
router.delete("/:address_id", authenticateUser, authorizeUser("customer"), deleteAddress);

export default router;
