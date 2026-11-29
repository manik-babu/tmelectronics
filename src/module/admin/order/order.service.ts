import { OrderStatus, Prisma } from "../../../../generated/prisma/client";
import AppError from "../../../helper/appError";
import { prisma } from "../../../lib/prisma";
import { OrderFilter } from "./order.interface";


const buildOrderFilter = (filters: OrderFilter): Prisma.OrderWhereInput => {
    const { status, startDate, endDate, text } = filters;

    const where: Prisma.OrderWhereInput = {};

    // Filter by order status
    if (status) {
        where.status = status;
    }

    // Filter by date range
    if (startDate || endDate) {
        where.createdAt = {
            ...(startDate && { gte: new Date(startDate) }),
            ...(endDate && { lte: new Date(endDate) }),
        };
    }

    // Search text across multiple fields
    if (text?.trim()) {
        where.OR = ["orderCode", "name", "phone", "address"].map((field) => ({
            [field]: {
                contains: text.trim(),
                mode: "insensitive",
            },
        }));
    }

    return where;
};
const getOrders = async (filter: OrderFilter) => {
    const orders = await prisma.order.findMany({
        where: buildOrderFilter(filter),
        orderBy: {
            createdAt: "desc",
        },
        take: 10,
        skip: filter.page ? (filter.page - 1) * 10 : 0,
    });
    const totalOrders = await prisma.order.count({
        where: buildOrderFilter(filter),
    });
    const totalPages = Math.ceil(totalOrders / 10);

    return {
        orders,
        meta: {
            currentPage: filter.page || 1,
            totalPages,
            totalOrders,
        }
    };
}
const updateOrder = async (orderId: string, status: OrderStatus) => {
    const order = await prisma.order.findUnique({
        where: {
            id: orderId,
        },
        select: {
            status: true,
        }
    });
    if (!order) {
        throw new AppError(404, "Order not found");
    }
    if (order.status === OrderStatus.CANCELLED) {
        throw new AppError(400, "Cannot update a cancelled order");
    }

    await prisma.order.update({
        where: {
            id: orderId,
        },
        data: {
            status: status as any,
        },
    });
}

const getOrderDetailsById = async (orderId: string) => {
    const order = await prisma.order.findUnique({
        where: {
            id: orderId,
        },
        include: {
            orderItems: {
                include: {
                    color: {
                        select: {
                            id: true,
                            name: true,
                            stock: true,
                        }
                    },
                },
                omit: {
                    colorId: true,
                    orderId: true,
                }
            }
        }
    });

    if (!order) {
        throw new AppError(404, "Order not found");
    }

    return order;
}

export const adminOrderService = {
    getOrders,
    updateOrder,
    getOrderDetailsById,
}