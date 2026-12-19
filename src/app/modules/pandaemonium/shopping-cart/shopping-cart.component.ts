import { NgForOf } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';

import { ShoppingCartService } from './shopping-cart.service';
import { ShoppingCartItem } from './shopping-list.model';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [NgForOf],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div>
      <h1>Needed</h1>
      <ul>
        <li *ngFor="let item of neededIngredients">
          {{ item.amount }} {{ item.unitOfMeasure }} {{ item.ingredient }}
        </li>
      </ul>
    </div>

    <div>
      <h1>Inventory</h1>
      <ul>
        <li *ngFor="let item of inventoryIngredients">
          {{ item.amount }} {{ item.unitOfMeasure }} {{ item.ingredient }}
        </li>
      </ul>
    </div>
  `,
})
export class ShoppingCartComponent implements OnInit {
  private readonly shoppingCartService = inject(ShoppingCartService);

  protected neededIngredients: ShoppingCartItem[] = [];
  protected inventoryIngredients: ShoppingCartItem[] = [];

  ngOnInit(): void {
    this.shoppingCartService.getShoppingCart().subscribe((response) => {
      this.neededIngredients = response.needed;
      this.inventoryIngredients = response.inventory;
    });
  }
}
