import { Prisma } from "../../../../generated/prisma/client";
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

export const adminOrderService = {
    getOrders,
}