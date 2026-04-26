import { Product, ApiProduct } from '../../models/product.models';
const PRODUCT_PLACEHOLDER = '';
const USER_PLACEHOLDER = '';

export function mapApiProduct(apiProduct: ApiProduct): Product {
  return {
    id: apiProduct.id,
    name: apiProduct.name,
    description: apiProduct.description,
    price: Number(apiProduct.price),
    imageUrl: apiProduct.imageUrl?.trim() || PRODUCT_PLACEHOLDER,
    category: apiProduct.category,
    rating: apiProduct.rating,
    reviewCount: apiProduct.reviewCount,
    inStock: apiProduct.inStock,
    reviews: (apiProduct.reviews ?? []).map((review) => ({
      id: review.id,
      productId: review.productId,
      userName: review.userName,
      userImageUrl: review.userImageUrl?.trim() || USER_PLACEHOLDER,
      rating: review.rating,
      title: review.title,
      comment: review.comment,
      reviewDate: new Date(review.reviewDate),
    })),
  };
}
