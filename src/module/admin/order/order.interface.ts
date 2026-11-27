import { OrderStatus } from "../../../../generated/prisma/enums";

export interface OrderFilter {
    status?: OrderStatus;
    startDate?: string;
    endDate?: string;
    page?: number;
    text?: string;
}