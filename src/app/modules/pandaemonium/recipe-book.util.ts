import { Ingredient } from './ingredients/ingredient.model';
import { RecipeDetails } from './recipes/recipe-details.model';
import { WeeklyMenuItem } from './weekly-menu/weekly-menu.model';

export interface Stock {
  ingredientId: number;
  unitOfMeasure: string;
  amount: number;
}
export function stockKey({
  ingredientId,
  unitOfMeasure,
}: Pick<Stock, 'ingredientId' | 'unitOfMeasure'>): string {
  return ingredientId + ':' + unitOfMeasure.trim().toLowerCase();
}
const DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];
export interface RecipeBook {
  inventory?: Stock[];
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
    typeof value['name'] === 'string' &&
    !!value['name'].trim()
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

  const inventory = value['inventory'] === undefined ? [] : value['inventory'];
  if (!Array.isArray(inventory)) {
    return false;
  }
  const keys = new Set<string>();
  for (const row of inventory) {
    if (!isRecord(row)) {
      return false;
    }
    const { ingredientId, unitOfMeasure, amount } = row;
    if (
      typeof ingredientId !== 'number' ||
      !ingredientIds.has(ingredientId) ||
      typeof unitOfMeasure !== 'string' ||
      !unitOfMeasure.trim() ||
      typeof amount !== 'number' ||
      !Number.isFinite(amount) ||
      amount < 0
    ) {
      return false;
    }
    const key = stockKey({ ingredientId, unitOfMeasure });
    if (keys.has(key)) {
      return false;
    }
    keys.add(key);
  }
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
        typeof entry['amount'] !== 'number' ||
        entry['amount'] <= 0 ||
        !Number.isFinite(entry['amount']) ||
        typeof entry['unitOfMeasure'] !== 'string' ||
        !entry['unitOfMeasure'].trim()
      ) {
        return false;
      }
    }
  }
  const validMeal = (meal: unknown) =>
    meal === null || (isNamedRecord(meal) && recipeIds.has(meal.id));
  return (
    ingredientIds.size === ingredients.length &&
    new Set(menu.map((day) => day?.day)).size === menu.length &&
    menu.every(
      (day) =>
        isRecord(day) &&
        typeof day['day'] === 'string' &&
        DAYS.includes(day['day']) &&
        validMeal(day['lunch']) &&
        validMeal(day['dinner']),
    )
  );
}

export function validateBook(value: unknown): RecipeBook {
  if (!isBook(value)) {
    throw new Error('Invalid recipe book');
  }
  return {
    ...value,
    inventory: value.inventory ?? [],
    menu: DAYS.map(
      (day) =>
        value.menu.find((item) => item.day === day) ?? {
          day,
          lunch: null,
          dinner: null,
        },
    ),
  };
}

export function nextId(items: readonly { id: number }[]): number {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}
