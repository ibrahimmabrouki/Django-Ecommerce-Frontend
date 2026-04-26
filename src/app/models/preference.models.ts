import { Category } from "./category.model";
export interface Preference {
  id: number;
  categoryId: number;
  categoryName: string;
}
