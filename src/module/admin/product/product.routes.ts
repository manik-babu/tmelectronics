import { Router } from "express";
import { upload } from "../../../config/cloudinary";
import { productController } from "./product.controller";
import { editProductSchema } from "./product.validation";
import validateRequest from "../../../middleware/validateRequest";

// /api/v1/admin/product
const router = Router();
router.post("/", upload.array("images", 5), productController.addProduct);
router.put("/:productId", validateRequest(editProductSchema), productController.editProduct);
export const adminProductRouter = router;