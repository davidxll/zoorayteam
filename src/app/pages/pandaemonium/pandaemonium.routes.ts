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
      { path: 'recipe', title: 'Recipes | Pandaemonium', component: RecipesComponent },
      { path: 'recipe/:id/edit', title: 'Edit recipe | Pandaemonium', component: RecipeDetailsComponent },
      { path: 'shopping-cart', title: 'Shopping cart | Pandaemonium', component: ShoppingCartComponent },
      { path: 'ingredients', title: 'Ingredients | Pandaemonium', component: IngredientsComponent },
      { path: 'weekly-menu', title: 'Weekly menu | Pandaemonium', component: WeeklyMenuComponent },
      { path: '**', redirectTo: 'recipe' },
    ]
  },
];
