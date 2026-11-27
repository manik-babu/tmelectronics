import { Router } from "express";
import { upload } from "../../../config/cloudinary";
import { productController } from "./product.controller";
import { editProductColorSchema, editProductSchema, productColorSchema } from "./product.validation";
import validateRequest from "../../../middleware/validateRequest";

// /api/v1/admin/products
const router = Router();

router.post("/", upload.array("images", 5), productController.addProduct);
router.put("/:productId", validateRequest(editProductSchema), productController.editProduct);

// product colors
router.post("/colors", validateRequest(productColorSchema), productController.addProductColor);
router.patch("/colors/:colorId", validateRequest(editProductColorSchema), productController.updateProductColor);

// product images
router.delete("/images/:imageId", productController.deleteProductImage);
router.put("/images/:productId", upload.array("images", 4), productController.addProductImages);
export const adminProductRouter = router;