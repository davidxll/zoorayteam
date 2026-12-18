import { Recipe } from '../recipes/recipe.model';

export class WeeklyMenuItem {
  day: string
  lunch: Recipe | null
  dinner: Recipe | null
}

export enum MealType {
  Lunch,
  Dinner
}