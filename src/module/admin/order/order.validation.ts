import * as z from "zod";
import { OrderStatus } from "../../../../generated/prisma/enums";

export const updateOrderSchema = z.object({
    status: z.enum(OrderStatus),
});