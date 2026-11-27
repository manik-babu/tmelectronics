import { Router } from "express";
import { publicController } from "./public.controller";
import validateRequest from "../../middleware/validateRequest";
import { GuestCartsSchema, OrderDetailsSchema, OrderSchema } from "./public.validation";
import { optionalAuth } from "../../middleware/optionalAuth";


// /api/v1/public
const router = Router();

router.get("/categories", publicController.gestAllCategories);
router.get("/brands", publicController.getAllBrands);
router.get("/offers", publicController.getAllOffers);

// Cards
router.post("/carts", validateRequest(GuestCartsSchema), publicController.getGuestCartsDetails);

// Orders
router.post("/orders", optionalAuth, validateRequest(OrderSchema), publicController.placeOrder);
router.patch("/orders/:orderId", optionalAuth, publicController.cancelOrder);
router.get("/orders", validateRequest(OrderDetailsSchema), publicController.getGuestOrderDetails);
router.get("/orders/:orderId", optionalAuth, publicController.getOrderDetailsById);
export const publicRouter = router;