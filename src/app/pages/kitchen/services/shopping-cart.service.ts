import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { recipeBookEndpoint } from 'src/app/api';
import { ShoppingList } from '../models/shopping-list.model';

@Injectable({
  providedIn: 'root'
})
export class ShoppingCartService {

  private shoppingCartUrl = `${recipeBookEndpoint}/shoppingcart`

  constructor(
    private http: HttpClient
  ) { }

  getShoppingCart(): Observable<ShoppingList> {
    return this.http.get<ShoppingList>(this.shoppingCartUrl);
  }
}
