import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { publicService } from "./public.service";
import { GuestCartItem, OrderProduct, OrderRequest } from "./public.interface";

const gestAllCategories = catchAsync(async (req: Request, res: Response) => {
    const categories = await publicService.getAllCategories();
    sendResponse(res, {
        code: 200,
        ok: true,
        message: "Categories fetched successfully",
        data: categories,
    });
});
const getAllBrands = catchAsync(async (req: Request, res: Response) => {
    const brands = await publicService.getAllBrands();
    sendResponse(res, {
        code: 200,
        ok: true,
        message: "Brands fetched successfully",
        data: brands,
    });
});
const getAllOffers = catchAsync(async (req: Request, res: Response) => {
    const offers = await publicService.getAllOffers();
    sendResponse(res, {
        code: 200,
        ok: true,
        message: "Offers fetched successfully",
        data: offers,
    });
});
const getGuestCartsDetails = catchAsync(async (req: Request, res: Response) => {
    const data = req.body;
    const productDetails = await Promise.all(data.map(async (item: GuestCartItem) => {
        const product = await publicService.getCartsProductById(item.productId);
        if (!product) {
            throw new Error(`Product with ID ${item.productId} not found`);
        }
        const color = product.colors.find(c => c.id === item.colorId);
        if (!color) {
            throw new Error(`Color with ID ${item.colorId} not found for product ${item.productId}`);
        }
        return {
            id: item.cartId,
            quantity: item.quantity,
            color: {
                id: color.id,
                name: color.name,
            },
            product: {
                id: product.id,
                title: product.title,
                price: product.price,
                discounted_price: product.discounted_price,
                image: product.productImages[0]?.url || null,
                colors: product.colors,
            }
        };
    }));
    sendResponse(res, {
        code: 200,
        ok: true,
        message: "Product fetched successfully",
        data: productDetails,
    });
});
const placeOrder = catchAsync(async (req: Request, res: Response) => {
    const { details, products }: OrderRequest = req.body;
    const userId = req.user === null ? null : req.user?.id as string;

    // Check product availability before placing the order
    const quantitiesByColor = await publicService.productAvailabilityCheck(products);

    // Fetch product details for each product in the order
    const orderProducts = await Promise.all(products.map(async (item: OrderProduct) => {
        return publicService.getOrderProductById(item);
    }));

    // Calculate total amount
    const totalAmount = orderProducts.reduce((total, item) => {
        return total + (item.product.price * item.quantity);
    }, 0);

    // Place the order using the service
    const order = await publicService.placeOrder(userId, details, orderProducts, totalAmount, quantitiesByColor);

    sendResponse(res, {
        code: 200,
        ok: true,
        message: "Order placed successfully",
        data: order,
    });
});
const cancelOrder = catchAsync(async (req: Request, res: Response) => {
    const orderId = req.params.orderId as string;
    const userId = req.user === null ? null : req.user?.id as string;

    await publicService.cancelOrder(orderId, userId);

    sendResponse(res, {
        code: 200,
        ok: true,
        message: "Order canceled successfully",
        data: null,
    });
});
const getGuestOrderDetails = catchAsync(async (req: Request, res: Response) => {
    let orders: string[] = [];
    const order = req.query.orders as string[] | string | undefined;

    if (Array.isArray(order)) {
        orders = order;
    } else if (typeof order === "string") {
        orders = [order];
    }

    const orderDetails = await publicService.getGuestOrderDetails(orders);

    sendResponse(res, {
        code: 200,
        ok: true,
        message: "Order details fetched successfully",
        data: orderDetails,
    });
});
const getOrderDetailsById = catchAsync(async (req: Request, res: Response) => {
    const orderId = req.params.orderId as string;
    const userId = req.user === null ? null : req.user?.id as string;

    const orderDetails = await publicService.getOrderDetailsById(orderId, userId);

    sendResponse(res, {
        code: 200,
        ok: true,
        message: "Order details fetched successfully",
        data: orderDetails,
    });
});

export const publicController = {
    gestAllCategories,
    getAllBrands,
    getAllOffers,
    getGuestCartsDetails,
    placeOrder,
    cancelOrder,
    getGuestOrderDetails,
    getOrderDetailsById,
}