import { RecipeBookStore } from './recipe-book.store';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ShoppingList } from '../models/shopping-list.model';

@Injectable({
  providedIn: 'root'
})
export class ShoppingCartService {

  constructor(
    private store: RecipeBookStore
  ) { }

  getShoppingCart(): Observable<ShoppingList> {
    return this.store.read(book => {
      const required: ShoppingList['required'] = [];
      for (const day of book.menu) {
        for (const meal of [day.lunch, day.dinner]) {
          if (!meal) continue;
          const recipe = book.recipes.find(item => item.id === meal.id);
          for (const { ingredient, amount, unitOfMeasure } of recipe?.ingredients ?? []) {
            const existing = required.find(item =>
              item.ingredient === ingredient.name && item.unitOfMeasure === unitOfMeasure);
            if (existing) existing.amount += Number(amount);
            else required.push({ ingredient: ingredient.name, amount: Number(amount), unitOfMeasure });
          }
        }
      }
      return { required, needed: required, inventory: [] };
    });
  }
}
