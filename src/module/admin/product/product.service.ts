import cloudinary from "../../../config/cloudinary";
import { env } from "../../../config/env";
import AppError from "../../../helper/appError";
import { prisma } from "../../../lib/prisma";
import { nanoId } from "../../../utils/nanoId";
import { EditProductColorData, EditProductData, ProductColorData, ProductSchema } from "./product.interface";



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
const updateProductColor = async (colorId: string, data: EditProductColorData) => {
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
const addProductColor = async (data: ProductColorData) => {
    const product = await prisma.product.count({
        where: {
            id: data.productId,
        },
    });
    if (product === 0) {
        throw new AppError(404, `Product not found`);
    }
    const existingColor = await prisma.color.count({
        where: {
            productId: data.productId,
            name: data.name,
        },
    });
    if (existingColor > 0) {
        throw new AppError(400, `Color with name ${data.name} already exists for the product`);
    }
    const color = await prisma.color.create({
        data: {
            productId: data.productId,
            name: data.name,
            stock: data.stock,
        },
        select: {
            id: true,
            name: true,
            stock: true,
        }
    });
    return color;
}
const deleteProductImage = async (imageId: string) => {
    const image = await prisma.productImage.count({
        where: {
            url: {
                contains: imageId,
            }
        },
    });
    if (image === 0) {
        throw new AppError(404, `Image not found`);
    }
    try {
        await prisma.productImage.deleteMany({
            where: {
                url: {
                    contains: imageId,
                }
            },
        });
    }
    catch (error) {
        throw new AppError(500, `Failed to delete image`);
    }
    await cloudinary.uploader.destroy(`${env.CLOUDINARY.CLOUDINARY_FOLDER}/products/${imageId}`)

}
const addProductImages = async (productId: string, images: { url: string }[]) => {
    const product = await prisma.product.count({
        where: {
            id: productId,
        },
    });
    if (product === 0) {
        throw new AppError(404, `Product not found`);
    }
    await prisma.productImage.createMany({
        data: images.map(image => ({
            productId,
            url: image.url,
        })),
    });
}

export const productService = {
    addProduct,
    editProduct,
    updateProductColor,
    addProductColor,
    deleteProductImage,
    addProductImages,
}