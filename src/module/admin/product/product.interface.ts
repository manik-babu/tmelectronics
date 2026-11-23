export interface ProductSchema {
    data: ProductData;
    images: {
        url: string;
    }[];
}

export interface ProductData {
    title: string;
    description: string;
    price: number;
    brand_name: string;
    category_name: string;
    colors: ProductColor[];
}

export interface ProductColor {
    name: string;
    stock: number;
}
export interface EditProductData {
    title: string;
    description: string;
    price: number;
    brand_name: string;
    category_name: string;
    discounted_price: number | null;
    offer_name: string | null;
}
export interface EditProductColorData {
    name: string;
    stock: number;
}
export interface ProductColorData {
    productId: string;
    name: string;
    stock: number;
}