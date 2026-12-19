import { Ingredient } from '../ingredients/ingredient.model';
import { Stock } from '../recipe-book.util';
export interface ShoppingCartItem extends Stock {
  ingredient: string;
}
export interface ShoppingList {
  ingredients: Ingredient[];
  planned: boolean;
  required: ShoppingCartItem[];
  needed: ShoppingCartItem[];
  inventory: ShoppingCartItem[];
}
