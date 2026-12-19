import { NgForOf, NgIf } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';

import { AddIngredientToolbarComponent } from './add-ingredient-toolbar/add-ingredient-toolbar.component';
import { Ingredient } from './ingredient.model';
import { IngredientService } from './ingredient.service';
import { SearchIngredientToolbarComponent } from './search-ingredient-toolbar/search-ingredient-toolbar.component';

@Component({
  selector: 'app-ingredients',
  standalone: true,
  imports: [
    NgIf,
    NgForOf,
    AddIngredientToolbarComponent,
    SearchIngredientToolbarComponent,
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <section
      *ngIf="
        addIngredientModeEnabled;
        then addIngredientToolbar;
        else searchIngredientToolbar
      "
    ></section>

    <ul
      class="grid grid-cols-1 flex-grow overflow-y-scroll md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4 scroll-thin max-h-[calc(100vh-190px)] md:max-h-[calc(100vh-262px)] lg:max-h-[calc(100vh-194px)]"
    >
      <li
        *ngFor="let ingredient of ingredients"
        class="p-4 bg-gray-700 rounded-md transition-all hover:ease-in select-none flex justify-between"
      >
        <span>{{ ingredient.name }}</span>
        <button
          aria-label="Delete {{ ingredient.name }}"
          (click)="deleteIngredient(ingredient.id)"
        >
          <img class="h-6 w-6" src="./assets/icons/trash.svg" alt="" />
        </button>
      </li>
    </ul>

    <ng-template #addIngredientToolbar>
      <app-add-ingredient-toolbar
        (add)="addIngredient($event)"
        (cancelled)="disableAddIngredientMode()"
      ></app-add-ingredient-toolbar>
    </ng-template>

    <ng-template #searchIngredientToolbar>
      <app-search-ingredient-toolbar
        (searchTextChange)="searchForIngredients($event)"
        (addClick)="enableAddIngredientMode()"
      ></app-search-ingredient-toolbar>
    </ng-template>
  `,
})
export class IngredientsComponent implements OnInit {
  private readonly ingredientService = inject(IngredientService);

  protected ingredients: Ingredient[] = [];
  protected addIngredientModeEnabled = false;

  ngOnInit(): void {
    this.getIngredients();
  }

  private getIngredients(): void {
    this.ingredientService
      .getIngredients()
      .subscribe((ingredients) => (this.ingredients = ingredients));
  }

  protected addIngredient(ingredient: string): void {
    this.ingredientService
      .addIngredient(ingredient)
      .subscribe(() => this.disableAddIngredientMode());
  }

  protected enableAddIngredientMode(): void {
    this.addIngredientModeEnabled = true;
  }

  protected disableAddIngredientMode(): void {
    this.addIngredientModeEnabled = false;
    this.getIngredients();
  }

  protected searchForIngredients(searchText: string): void {
    if (searchText.trim() === '') {
      this.getIngredients();
      return;
    }

    this.ingredientService
      .searchIngredients(searchText)
      .subscribe((ingredients) => (this.ingredients = ingredients));
  }

  protected deleteIngredient(ingredientId: number) {
    this.ingredientService
      .deleteIngredient(ingredientId)
      .subscribe(() => this.getIngredients());
  }
}
