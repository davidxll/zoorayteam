import { Ingredient } from '../ingredients/ingredient.model';
import { Recipe } from './recipe.model';

export interface RecipeDetails extends Recipe {
  description?: string;
  ingredients: RecipeIngredient[];
}

export interface RecipeIngredient {
  id?: number;
  amount: number;
  unitOfMeasure: string;
  ingredient: Ingredient;
}
