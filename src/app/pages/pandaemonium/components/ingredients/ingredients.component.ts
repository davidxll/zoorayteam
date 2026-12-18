import { NgForOf, NgIf } from '@angular/common';
import { AddIngredientToolbarComponent } from './add-ingredient-toolbar/add-ingredient-toolbar.component';
import { SearchIngredientToolbarComponent } from './search-ingredient-toolbar/search-ingredient-toolbar.component';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Ingredient } from '../../models/ingredient.model';
import { IngredientService } from '../../services/ingredient.service';

@Component({
  selector: 'app-ingredients',
  standalone: true,
  imports: [NgIf, NgForOf, AddIngredientToolbarComponent, SearchIngredientToolbarComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <section *ngIf="addIngredientModeEnabled; then addIngredientToolbar else searchIngredientToolbar"></section>

    <ul class="grid grid-cols-1 flex-grow overflow-y-scroll md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4 scroll-thin max-h-[calc(100vh-190px)] md:max-h-[calc(100vh-262px)] lg:max-h-[calc(100vh-194px)]">
      <li
        *ngFor="let ingredient of ingredients"
        class="p-4 bg-gray-700 rounded-md transition-all hover:ease-in select-none flex justify-between">
        <span>{{ ingredient.name }}</span>
        <button aria-label="Delete {{ingredient.name}}" (click)="deleteIngredient(ingredient.id)">
          <img class="h-6 w-6" src="./assets/icons/trash.svg" alt="">
        </button>
      </li>
    </ul>

    <ng-template #addIngredientToolbar>
      <app-add-ingredient-toolbar
        (add)="addIngredient($event)"
        (cancel)="disableAddIngredientMode()"
      ></app-add-ingredient-toolbar>
    </ng-template>

    <ng-template #searchIngredientToolbar>
      <app-search-ingredient-toolbar
        (search)="searchForIngredients($event)"
        (addClick)="enableAddIngredientMode()"
      ></app-search-ingredient-toolbar>
    </ng-template>
  `
})
export class IngredientsComponent implements OnInit {

  ingredients: Ingredient[] = [];
  addIngredientModeEnabled: boolean = false;

  constructor(private ingredientService: IngredientService) { }

  ngOnInit(): void {
    this.getIngredients();
  }

  getIngredients(): void {
    this.ingredientService.getIngredients()
      .subscribe(ingredients => this.ingredients = ingredients);
  }

  addIngredient(ingredient: string): void {
    this.ingredientService.addIngredient(ingredient)
      .subscribe(() => this.disableAddIngredientMode())
  }

  enableAddIngredientMode(): void {
    this.addIngredientModeEnabled = true;
  }

  disableAddIngredientMode(): void {
    this.addIngredientModeEnabled = false;
    this.getIngredients();
  }

  searchForIngredients(searchText: string): void {
    if (searchText.trim() === "") {
      this.getIngredients();
      return;
    }

    this.ingredientService.searchIngredients(searchText)
      .subscribe(ingredients => this.ingredients = ingredients);
  }

  deleteIngredient(ingredientId: number) {
    this.ingredientService.deleteIngredient(ingredientId)
      .subscribe(() => this.getIngredients());
  }
}
