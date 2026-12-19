import { Recipe } from '../recipes/recipe.model';

export interface WeeklyMenuItem {
  day: string;
  lunch: Recipe | null;
  dinner: Recipe | null;
}

export enum MealType {
  Lunch,
  Dinner,
}
