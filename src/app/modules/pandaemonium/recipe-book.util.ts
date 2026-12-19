import { Ingredient } from './ingredients/ingredient.model';
import { RecipeDetails } from './recipes/recipe-details.model';
import { WeeklyMenuItem } from './weekly-menu/weekly-menu.model';

export interface RecipeBook {
  recipes: RecipeDetails[];
  ingredients: Ingredient[];
  menu: WeeklyMenuItem[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isNamedRecord(value: unknown): value is Ingredient {
  return (
    isRecord(value) &&
    Number.isSafeInteger(value['id']) &&
    typeof value['name'] === 'string'
  );
}

function isBook(value: unknown): value is RecipeBook {
  if (!isRecord(value)) {
    return false;
  }
  const { ingredients, recipes, menu } = value;
  if (
    !Array.isArray(ingredients) ||
    !ingredients.every(isNamedRecord) ||
    !Array.isArray(recipes) ||
    !Array.isArray(menu)
  ) {
    return false;
  }
  const ingredientIds = new Set(ingredients.map((item) => item.id));
  const recipeIds = new Set<number>();
  for (const recipe of recipes) {
    if (
      !isRecord(recipe) ||
      !isNamedRecord(recipe) ||
      recipeIds.has(recipe.id) ||
      !Array.isArray(recipe['ingredients']) ||
      (recipe['description'] !== undefined &&
        typeof recipe['description'] !== 'string')
    ) {
      return false;
    }
    recipeIds.add(recipe.id);
    for (const entry of recipe['ingredients']) {
      // Earlier editors omitted the line ID when adding an ingredient.
      if (
        !isRecord(entry) ||
        (entry['id'] !== undefined && !Number.isSafeInteger(entry['id'])) ||
        !isNamedRecord(entry['ingredient']) ||
        !ingredientIds.has(entry['ingredient'].id) ||
        !Number.isFinite(entry['amount']) ||
        typeof entry['unitOfMeasure'] !== 'string'
      ) {
        return false;
      }
    }
  }
  const validMeal = (meal: unknown) =>
    meal === null || (isNamedRecord(meal) && recipeIds.has(meal.id));
  return (
    ingredientIds.size === ingredients.length &&
    menu.every(
      (day) =>
        isRecord(day) &&
        typeof day['day'] === 'string' &&
        validMeal(day['lunch']) &&
        validMeal(day['dinner']),
    )
  );
}

export function validateBook(value: unknown): RecipeBook {
  if (!isBook(value)) {
    throw new Error('Invalid recipe book');
  }
  return value;
}

export function nextId(items: readonly { id: number }[]): number {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}
