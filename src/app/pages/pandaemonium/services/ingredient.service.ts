import { RecipeBookStore, nextId } from './recipe-book.store';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Ingredient } from '../models/ingredient.model';
import { tap } from 'rxjs/operators';
import { AlertMessage } from 'src/app/models/alert-message.model';
import { AlertService } from 'src/app/services/alert.service';

@Injectable({
  providedIn: 'root'
})
export class IngredientService {

  constructor(
    private store: RecipeBookStore,
    private alertService: AlertService
  ) { }

  getIngredients(): Observable<Ingredient[]> {
    return this.store.read(book => book.ingredients);
  }

  addIngredient(ingredientName: string): Observable<void> {
    return this.store.update(book => {
      book.ingredients.push({ id: nextId(book.ingredients), name: ingredientName });
    })
      .pipe(
        tap(() => {
          const result = {
            level: 'success',
            message: `Added '${ingredientName}' Ingredient`,
            icon: 'document-add',
            length: 4000
          } as AlertMessage;
          this.alertService.sendMessage(result);
        })
      );
  }

  searchIngredients(searchText: string): Observable<Ingredient[]> {
    return this.store.read(book => book.ingredients.filter(item =>
      item.name.toLowerCase().includes(searchText.trim().toLowerCase())));
  }

  deleteIngredient(ingredientId: number): Observable<void> {
    return this.store.update(book => {
      book.ingredients = book.ingredients.filter(item => item.id !== ingredientId);
      for (const recipe of book.recipes) {
        recipe.ingredients = recipe.ingredients.filter(item => item.ingredient.id !== ingredientId);
      }
    })
      .pipe(
        tap(() => {
          const result = {
            level: 'success',
            message: `Ingredient Deleted`,
            icon: 'trash',
            length: 4000
          } as AlertMessage;
          this.alertService.sendMessage(result);
        }),
      );
  }
}
