export interface ShoppingCartItem {
  amount: number;
  unitOfMeasure: string;
  ingredient: string;
}

export interface ShoppingList {
  required: ShoppingCartItem[];
  needed: ShoppingCartItem[];
  inventory: ShoppingCartItem[];
}
