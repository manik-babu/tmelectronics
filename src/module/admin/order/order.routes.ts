import { Router } from "express";
import { adminOrderController } from "./order.controller";
import validateRequest from "../../../middleware/validateRequest";
import { updateOrderSchema } from "./order.validation";

// /api/v1/admin/orders
const router = Router();

router.get("/", adminOrderController.getOrders);
router.get("/:orderId", adminOrderController.getOrderDetailsById);
router.patch("/:orderId", validateRequest(updateOrderSchema), adminOrderController.updateOrder);


export const adminOrderRouter = router;