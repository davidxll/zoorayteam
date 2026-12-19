import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { RecipeBookService } from '../recipe-book.service';
import { ShoppingList } from './shopping-list.model';

@Injectable({
  providedIn: 'root',
})
export class ShoppingCartService {
  private readonly store = inject(RecipeBookService);

  getShoppingCart(): Observable<ShoppingList> {
    return this.store.read((book) => {
      const required: ShoppingList['required'] = [];
      for (const day of book.menu) {
        for (const meal of [day.lunch, day.dinner]) {
          if (!meal) {
            continue;
          }
          const recipe = book.recipes.find((item) => item.id === meal.id);
          for (const {
            ingredient,
            amount,
            unitOfMeasure,
          } of recipe?.ingredients ?? []) {
            const existing = required.find(
              (item) =>
                item.ingredient === ingredient.name &&
                item.unitOfMeasure === unitOfMeasure,
            );
            if (existing) {
              existing.amount += Number(amount);
            } else {
              required.push({
                ingredient: ingredient.name,
                amount: Number(amount),
                unitOfMeasure,
              });
            }
          }
        }
      }
      return { required, needed: required, inventory: [] };
    });
  }
}
