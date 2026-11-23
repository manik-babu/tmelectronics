import AppError from "../../../helper/appError";
import { prisma } from "../../../lib/prisma";
import { nanoId } from "../../../utils/nanoId";
import { EditProductData, ProductSchema } from "./product.interface";



const addProduct = async ({ data, images }: ProductSchema) => {
    const product = await prisma.product.create({
        data: {
            sku: nanoId(),
            title: data.title,
            description: data.description,
            price: data.price,
            brand_name: data.brand_name,
            category_name: data.category_name,
            colors: {
                create: data.colors
            },
            productImages: {
                create: images
            },
        },
    });
    return product;
}
const editProduct = async (productId: string, data: EditProductData) => {
    const product = await prisma.product.count({
        where: {
            id: productId,
        },
    });
    if (product === 0) {
        throw new AppError(404, `Product not found`);
    }
    await prisma.product.update({
        where: {
            id: productId,
        },
        data: {
            title: data.title,
            description: data.description,
            price: data.price,
            brand_name: data.brand_name,
            category_name: data.category_name,
            discounted_price: data.discounted_price,
            offer_name: data.offer_name,
        },
    });
}
const updateProductColor = async (colorId: string, data: { name: string; stock: number }) => {
    const color = await prisma.color.count({
        where: {
            id: colorId,
        },
    });
    if (color === 0) {
        throw new AppError(404, `Color not found for the product`);
    }
    await prisma.color.update({
        where: {
            id: colorId,
        },
        data: {
            name: data.name,
            stock: data.stock,
        },
    });
}

export const productService = {
    addProduct,
    editProduct,
    updateProductColor,
}