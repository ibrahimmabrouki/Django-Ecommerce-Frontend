import { Product } from "./product.models";

export type CartItem = {
    product: Product;
    quantity: number;
    priceAtTime: number;
}

export type CartItemPayload = {
    productId: number;
    quantity: number;
    priceAtTime: number;
}