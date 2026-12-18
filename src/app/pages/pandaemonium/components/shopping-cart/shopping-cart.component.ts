import { NgForOf } from '@angular/common';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ShoppingCartItem } from '../../models/shopping-list.model';
import { ShoppingCartService } from '../../services/shopping-cart.service';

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
          {{item.amount}} {{item.unitOfMeasure}} {{item.ingredient}}
        </li>
      </ul>
    </div>

    <div>
      <h1>Inventory</h1>
      <ul>
        <li *ngFor="let item of inventoryIngredients">
          {{item.amount}} {{item.unitOfMeasure}} {{item.ingredient}}
        </li>
      </ul>
    </div>
  `
})
export class ShoppingCartComponent implements OnInit {

  neededIngredients: ShoppingCartItem[];
  inventoryIngredients: ShoppingCartItem[];

  constructor(private shoppingCartService: ShoppingCartService) { }

  ngOnInit(): void {
    this.shoppingCartService.getShoppingCart()
      .subscribe(response => {
        this.neededIngredients = response.needed;
        this.inventoryIngredients = response.inventory;
      });
  }

}
