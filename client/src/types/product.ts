export type Category = "upper-body" | "bottom-body";
export type Subcategory = "simple" | "formal" | "sport";

export interface Product {
  id: number;
  name: string;
  category: Category;
  subcategories: Subcategory[];
  type: string;
  brand: string;
  color: string;
  size: string[];
  price: number;
  discount: number;
  image: string;
}
