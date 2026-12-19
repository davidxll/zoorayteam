import { NgForOf } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  OnChanges,
  output,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Ingredient } from '../../../ingredients/ingredient.model';
import { IngredientService } from '../../../ingredients/ingredient.service';
import { RecipeIngredient } from '../../recipe-details.model';

@Component({
  selector: 'app-ingredient-selector',
  standalone: true,
  imports: [NgForOf, FormsModule],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="mt-4 grid grid-cols-12 gap-5">
      <section
        class="bg-gray-800 rounded-md p-3 border-2 border-gray-700 lg:col-span-6 col-span-12"
      >
        <h2 class="text-lg font-semibold">Search for Ingredient</h2>
        <div class="toolbar mb-4">
          <div class="toolbar-input">
            <div class="toolbar-icon-green">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              [ngModel]="searchText"
              (ngModelChange)="onSearchTextChange($event)"
              type="text"
              aria-label="Search ingredient"
              placeholder="Search for an ingredient..."
            />
          </div>
        </div>
        @if (!searchResult.length) {
          <p>No more matching ingredients.</p>
        }
        <ul>
          <li
            *ngFor="let result of searchResult"
            class="mb-1 flex justify-between items-center pl-4 p-1 rounded-md transition-all ease-in hover:bg-gray-700"
          >
            <span>{{ result.name }}</span>
            <button
              class="btn-blue sm:mr-5"
              aria-label="Add {{ result.name }}"
              (click)="addIngredientToList(result)"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                class="w-6 h-6"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
            </button>
          </li>
        </ul>
      </section>
      <aside
        class="bg-gray-800 rounded-md p-3 border-2 border-gray-700 lg:col-span-6 col-span-12"
      >
        <h2 class="text-lg font-semibold">Ingredient List</h2>
        <ul>
          <li
            class="flex justify-end items-center mb-1 group"
            *ngFor="let recipeIngredient of ingredientList()"
          >
            <input
              aria-label="Amount of {{ recipeIngredient.ingredient.name }}"
              type="number"
              class="w-16 mr-2 p-2 bg-gray-900 border-2 border-gray-800 rounded-md"
              [(ngModel)]="recipeIngredient.amount"
            />
            <input
              aria-label="Unit for {{ recipeIngredient.ingredient.name }}"
              class="w-36 mr-5 p-2 bg-gray-900 border-2 border-gray-800 rounded-md"
              [(ngModel)]="recipeIngredient.unitOfMeasure"
            />
            <span class="flex-grow mr-4">{{
              recipeIngredient.ingredient.name
            }}</span>
            <button
              aria-label="Remove {{ recipeIngredient.ingredient.name }}"
              class="text-red-300 ease-out sm:opacity-0 transition-all group-hover:opacity-100 focus:opacity-100"
              (click)="deleteIngredientFromList(recipeIngredient)"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </li>
        </ul>
      </aside>
    </div>
  `,
})
export class IngredientSelectorComponent implements OnChanges {
  private readonly ingredientService = inject(IngredientService);

  readonly ingredientList = input.required<RecipeIngredient[]>();
  readonly ingredientListChange = output<RecipeIngredient[]>();

  protected searchText = '';
  protected searchResult: Ingredient[] = [];

  ngOnChanges(): void {
    this.onSearchTextChange(this.searchText);
  }

  protected onSearchTextChange(searchText: string): void {
    this.searchText = searchText;
    const results = searchText.trim()
      ? this.ingredientService.searchIngredients(searchText)
      : this.ingredientService.getIngredients();
    results.subscribe(
      (ingredients) =>
        (this.searchResult = this.availableIngredients(ingredients)),
    );
  }

  protected addIngredientToList(ingredient: Ingredient): void {
    const recipeIngredient: RecipeIngredient = {
      ingredient,
      amount: 1,
      unitOfMeasure: 'Unit',
    };

    this.searchResult = this.searchResult.filter((r) => ingredient.id !== r.id);
    this.ingredientListChange.emit([
      ...this.ingredientList(),
      recipeIngredient,
    ]);
  }

  private availableIngredients(ingredients: Ingredient[]): Ingredient[] {
    const selected = new Set(
      this.ingredientList().map((entry) => entry.ingredient.id),
    );
    return ingredients
      .filter((ingredient) => !selected.has(ingredient.id))
      .slice(0, 5);
  }

  protected deleteIngredientFromList(recipeIngredient: RecipeIngredient): void {
    this.ingredientListChange.emit(
      this.ingredientList().filter((r) => recipeIngredient !== r),
    );
  }
}
