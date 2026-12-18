import { Routes } from '@angular/router';
import { IngredientsComponent } from './components/ingredients/ingredients.component';
import { RecipeDetailsComponent } from './components/recipe-details/recipe-details.component';
import { RecipesComponent } from './components/recipes/recipes.component';
import { ShoppingCartComponent } from './components/shopping-cart/shopping-cart.component';
import { WeeklyMenuComponent } from './components/weekly-menu/weekly-menu.component';
import { PandaemoniumComponent } from './pandaemonium.component';

export const pandaemoniumRoutes: Routes = [
  {
    path: '',
    component: PandaemoniumComponent,
    children: [
      { path: 'recipe', component: RecipesComponent },
      { path: 'recipe/:id/edit', component: RecipeDetailsComponent },
      { path: 'shopping-cart', component: ShoppingCartComponent },
      { path: 'ingredients', component: IngredientsComponent },
      { path: 'weekly-menu', component: WeeklyMenuComponent },
      { path: '**', redirectTo: 'recipe' },
    ]
  },
];
