import { Router } from "express";
import { upload } from "../../../config/cloudinary";
import { productController } from "./product.controller";
import { editProductColorSchema, editProductSchema } from "./product.validation";
import validateRequest from "../../../middleware/validateRequest";

// /api/v1/admin/products
const router = Router();
router.post("/", upload.array("images", 5), productController.addProduct);
router.put("/:productId", validateRequest(editProductSchema), productController.editProduct);
router.patch("/color/:colorId", validateRequest(editProductColorSchema), productController.updateProductColor);
export const adminProductRouter = router;