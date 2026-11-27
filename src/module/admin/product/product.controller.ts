import { Request, Response } from "express";
import catchAsync from "../../../utils/catchAsync";
import sendResponse from "../../../utils/sendResponse";
import { uploadToCloudinary } from "../../../config/cloudinary";
import { productSchema } from "./product.validation";
import { productService } from "./product.service";
import { EditProductColorData, EditProductData, ProductColorData } from "./product.interface";

const addProduct = catchAsync(async (req: Request, res: Response) => {
    const { error, data } = productSchema.safeParse(JSON.parse(req.body.data));
    if (!data || error) {
        return sendResponse(res, {
            code: 400,
            ok: false,
            message: "Required fields are missing or invalid",
            data: error,
        });
    }

    const files = req.files as Express.Multer.File[];
    if (!files || files.length === 0) {
        return sendResponse(res, {
            code: 400,
            ok: false,
            message: "No images uploaded",
        });
    }

    // Upload images to Cloudinary
    const uploadedImages = await Promise.all(files.map(async (file) => {
        const image = await uploadToCloudinary({
            file: file,
            folder: "products",
            resource_type: "image",
        });
        return {
            url: image.secure_url
        };
    }));
    const uploaded = await productService.addProduct({
        data,
        images: uploadedImages,
    });

    sendResponse(res, {
        code: 201,
        ok: true,
        message: "Product added successfully",
        data: uploaded,
    });
});
const editProduct = catchAsync(async (req: Request, res: Response) => {
    const productId = req.params.productId as string;
    const data = req.body as EditProductData;

    await productService.editProduct(productId, data);
    sendResponse(res, {
        code: 200,
        ok: true,
        message: "Product edited successfully",
        data: null,
    });
});
const updateProductColor = catchAsync(async (req: Request, res: Response) => {
    const colorId = req.params.colorId as string;
    const data = req.body as EditProductColorData;

    await productService.updateProductColor(colorId, data);
    sendResponse(res, {
        code: 200,
        ok: true,
        message: "Product color updated successfully",
        data: null,
    });
});
const addProductColor = catchAsync(async (req: Request, res: Response) => {
    const data = req.body as ProductColorData;

    const color = await productService.addProductColor(data);
    sendResponse(res, {
        code: 201,
        ok: true,
        message: "Product color added successfully",
        data: color,
    });
});
const deleteProductImage = catchAsync(async (req: Request, res: Response) => {
    const imageId = req.params.imageId as string;

    await productService.deleteProductImage(imageId);
    sendResponse(res, {
        code: 200,
        ok: true,
        message: "Product image deleted successfully",
        data: null,
    });
});
const addProductImages = catchAsync(async (req: Request, res: Response) => {
    const productId = req.params.productId as string;
    const files = req.files as Express.Multer.File[];
    if (!files || files.length === 0) {
        return sendResponse(res, {
            code: 400,
            ok: false,
            message: "No images uploaded",
        });
    }

    // Upload images to Cloudinary
    const uploadedImages = await Promise.all(files.map(async (file) => {
        const image = await uploadToCloudinary({
            file: file,
            folder: "products",
            resource_type: "image",
        });
        return {
            url: image.secure_url
        };
    }));
    await productService.addProductImages(productId, uploadedImages);
    sendResponse(res, {
        code: 200,
        ok: true,
        message: "Product images added successfully",
        data: null,
    });
});

export const productController = {
    addProduct,
    editProduct,
    updateProductColor,
    addProductColor,
    deleteProductImage,
    addProductImages,
}