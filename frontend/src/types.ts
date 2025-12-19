export enum FilterType {
  ALL = "All",
  TOPS = "Tops",
  BOTTOMS = "Bottoms",
  OUTERWEAR = "Outerwear",
}

export interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  category: FilterType;
  size: string;
  tags: string[];
    condition:string,
    brand: string
}

export interface CartItem extends Product {
  quantity: number;
}