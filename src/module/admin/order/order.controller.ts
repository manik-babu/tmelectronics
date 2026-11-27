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

export const adminOrderController = {
    getOrders,
}