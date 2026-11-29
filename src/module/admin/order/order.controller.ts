import { Request, Response } from "express";
import catchAsync from "../../../utils/catchAsync";
import sendResponse from "../../../utils/sendResponse";
import { OrderFilter } from "./order.interface";
import { adminOrderService } from "./order.service";

const getOrders = catchAsync(async (req: Request, res: Response) => {
    const filter = req.query as unknown as OrderFilter;

    const orders = await adminOrderService.getOrders(filter);

    sendResponse(res, {
        code: 200,
        ok: true,
        message: "Orders fetched successfully",
        data: orders,
    });
});
const updateOrder = catchAsync(async (req: Request, res: Response) => {
    const orderId = req.params.orderId as string;
    const { status } = req.body;

    await adminOrderService.updateOrder(orderId, status);

    sendResponse(res, {
        code: 200,
        ok: true,
        message: "Order updated successfully",
        data: null,
    });
});
const getOrderDetailsById = catchAsync(async (req: Request, res: Response) => {
    const orderId = req.params.orderId as string;

    const orderDetails = await adminOrderService.getOrderDetailsById(orderId);

    sendResponse(res, {
        code: 200,
        ok: true,
        message: "Order details fetched successfully",
        data: orderDetails,
    });
});

export const adminOrderController = {
    getOrders,
    updateOrder,
    getOrderDetailsById,
}