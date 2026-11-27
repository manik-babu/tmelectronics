import { Router } from "express";
import { adminOrderController } from "./order.controller";

// /api/v1/admin/orders
const router = Router();

router.get("/", adminOrderController.getOrders);

export const adminOrderRouter = router;