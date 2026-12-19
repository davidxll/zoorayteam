import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AlertService } from 'src/app/shared/alerts/alert.service';

import { RecipeBookService } from '../recipe-book.service';
import { Stock, stockKey } from '../recipe-book.util';
import { ShoppingCartItem, ShoppingList } from './shopping-list.model';
@Injectable({ providedIn: 'root' })
export class ShoppingCartService {
  private readonly store = inject(RecipeBookService);
  private readonly alerts = inject(AlertService);
  getShoppingCart(): Observable<ShoppingList> {
    return this.store.read(({ ingredients, recipes, menu, inventory = [] }) => {
      const names = new Map(ingredients.map((i) => [i.id, i.name]));
      const describe = (row: Stock) => ({
        ...row,
        ingredient: names.get(row.ingredientId) ?? '',
      });
      const totals = new Map<string, ShoppingCartItem>();
      const stock = new Map(
        inventory.map((row) => [stockKey(row), row.amount]),
      );
      const meals = menu
        .flatMap((day) => [day.lunch, day.dinner])
        .filter((meal) => meal !== null);
      for (const meal of meals) {
        const recipe = recipes.find((r) => r.id === meal.id);
        for (const line of recipe?.ingredients ?? []) {
          const row = {
            ingredientId: line.ingredient.id,
            unitOfMeasure: line.unitOfMeasure.trim(),
            amount: line.amount,
          };
          const key = stockKey(row);
          const existing = totals.get(key);
          if (existing) {
            existing.amount += row.amount;
          } else {
            totals.set(key, describe(row));
          }
        }
      }
      const required = [...totals.values()];
      const needed = required
        .map((row) => ({
          ...row,
          amount: Math.max(row.amount - (stock.get(stockKey(row)) ?? 0), 0),
        }))
        .filter((row) => row.amount > 0);
      return {
        ingredients,
        planned: meals.length > 0,
        required,
        needed,
        inventory: inventory.map(describe),
      };
    });
  }
  updateStock(original: string | null, draft?: Stock): Observable<void> {
    return this.store
      .update((book) => {
        const inventory = (book.inventory ?? []).filter(
          (row) => stockKey(row) !== original,
        );
        if (draft) {
          const { ingredientId, amount } = draft;
          const unitOfMeasure = draft.unitOfMeasure.trim();
          if (
            !book.ingredients.some((i) => i.id === ingredientId) ||
            !unitOfMeasure ||
            !Number.isFinite(amount) ||
            amount < 0
          ) {
            throw new Error(
              'Choose an ingredient, a unit and a nonnegative amount.',
            );
          }
          if (inventory.some((row) => stockKey(row) === stockKey(draft))) {
            throw new Error(
              'This ingredient and unit already exist. Edit the stock row instead.',
            );
          }
          inventory.push({ ingredientId, unitOfMeasure, amount });
        }
        book.inventory = inventory;
      })
      .pipe(
        tap(() => this.alerts.success('Inventory updated', 'switch-vertical')),
      );
  }
}
