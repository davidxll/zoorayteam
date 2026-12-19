import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

import { RecipeBookService } from '../recipe-book.service';
import { Stock, stockKey } from '../recipe-book.util';
import { ShoppingCartService } from './shopping-cart.service';
import { ShoppingList } from './shopping-list.model';
@Component({
  selector: 'app-shopping-cart',
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @if (cart) {
      <div
        class="grid gap-4 md:grid-cols-2 overflow-auto max-h-[calc(100vh-220px)]"
      >
        <section class="bg-gray-800 p-4 rounded-md">
          <h2 class="text-xl font-semibold mb-3">Needed</h2>
          @for (row of cart.needed; track row) {
            <p class="py-2">
              {{ row.amount }} {{ row.unitOfMeasure }} {{ row.ingredient }}
            </p>
          } @empty {
            <p>
              {{
                !cart.planned
                  ? 'No meals planned this week.'
                  : cart.required.length
                    ? 'All planned meals are fully stocked.'
                    : 'Planned recipes have no ingredients.'
              }}
            </p>
          }
        </section>
        <section class="bg-gray-800 p-4 rounded-md">
          <h2 class="text-xl font-semibold mb-3">Inventory</h2>
          @if (!cart.ingredients.length) {
            <p>Add an ingredient first.</p>
          } @else {
            <form class="grid grid-cols-2 gap-2 mb-4" (ngSubmit)="save()">
              <label class="col-span-2"
                >Ingredient<select
                  class="block w-full bg-gray-900 rounded"
                  name="ingredient"
                  [(ngModel)]="draft.ingredientId"
                >
                  @for (item of cart.ingredients; track item.id) {
                    <option [ngValue]="item.id">{{ item.name }}</option>
                  }
                </select></label
              >
              <label
                >Amount<input
                  class="block w-full bg-gray-900 rounded"
                  type="number"
                  step="any"
                  min="0"
                  name="amount"
                  [(ngModel)]="draft.amount"
              /></label>
              <label
                >Unit<input
                  class="block w-full bg-gray-900 rounded"
                  name="unit"
                  [(ngModel)]="draft.unitOfMeasure"
              /></label>
              <button class="btn-green">
                {{ original ? 'Save stock' : 'Add stock' }}
              </button>
              @if (original) {
                <button type="button" class="btn-cancel" (click)="reset()">
                  Cancel
                </button>
              }
            </form>
          }
          @for (row of cart.inventory; track row) {
            <div class="flex gap-3 py-2 border-t border-gray-600">
              <span class="flex-1"
                >{{ row.amount }} {{ row.unitOfMeasure }}
                {{ row.ingredient }}</span
              >
              <button class="text-green-300" (click)="edit(row)">Edit</button>
              <button class="text-red-300" (click)="remove(row)">Remove</button>
            </div>
          } @empty {
            <p>No stock recorded.</p>
          }
        </section>
      </div>
    }
  `,
})
export class ShoppingCartComponent implements OnInit {
  private readonly service = inject(ShoppingCartService);
  private readonly store = inject(RecipeBookService);
  protected cart?: ShoppingList;
  protected original: string | null = null;
  protected draft: Stock = {
    ingredientId: 0,
    amount: 1,
    unitOfMeasure: 'Unit',
  };
  ngOnInit() {
    this.refresh();
  }
  private refresh() {
    this.service.getShoppingCart().subscribe((cart) => {
      this.cart = cart;
      this.reset();
    });
  }
  protected reset() {
    this.store.editError.set('');
    this.original = null;
    this.draft = {
      ingredientId: this.cart?.ingredients[0]?.id ?? 0,
      amount: 1,
      unitOfMeasure: 'Unit',
    };
  }
  protected edit(row: Stock) {
    this.original = stockKey(row);
    this.draft = { ...row };
  }
  protected save() {
    this.service
      .updateStock(this.original, this.draft)
      .subscribe(() => this.refresh());
  }
  protected remove(row: Stock) {
    this.service.updateStock(stockKey(row)).subscribe(() => this.refresh());
  }
}
