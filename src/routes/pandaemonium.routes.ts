import { Routes } from '@angular/router';

import { IngredientsComponent } from '../app/modules/pandaemonium/ingredients/ingredients.component';
import { PandaemoniumComponent } from '../app/modules/pandaemonium/pandaemonium.component';
import { RecipeDetailsComponent } from '../app/modules/pandaemonium/recipes/recipe-details/recipe-details.component';
import { RecipesComponent } from '../app/modules/pandaemonium/recipes/recipes.component';
import { ShoppingCartComponent } from '../app/modules/pandaemonium/shopping-cart/shopping-cart.component';
import { WeeklyMenuComponent } from '../app/modules/pandaemonium/weekly-menu/weekly-menu.component';

export const PANDAEMONIUM_ROUTES: Routes = [
  {
    path: '',
    component: PandaemoniumComponent,
    children: [
      {
        path: 'recipe',
        title: 'Recipes | Pandaemonium',
        component: RecipesComponent,
      },
      {
        path: 'recipe/:id/edit',
        title: 'Edit recipe | Pandaemonium',
        component: RecipeDetailsComponent,
      },
      {
        path: 'shopping-cart',
        title: 'Shopping cart | Pandaemonium',
        component: ShoppingCartComponent,
      },
      {
        path: 'ingredients',
        title: 'Ingredients | Pandaemonium',
        component: IngredientsComponent,
      },
      {
        path: 'weekly-menu',
        title: 'Weekly menu | Pandaemonium',
        component: WeeklyMenuComponent,
      },
      { path: '**', redirectTo: 'recipe' },
    ],
  },
];
