import {Routes} from '@angular/router';
import {RecipeOverview} from './pages/recipe-overview/recipe-overview';
import {RecipeCreate} from './pages/recipe-upsert/recipe-create';
import {AllRecipesOverview} from './pages/all-recipes-overview/all-recipes-overview';
import {SmartSearch} from './pages/smart-search/smart-search';

export const routes: Routes = [
  {
    path: 'recipe/:id',
    component: RecipeOverview
  },
  {
    path: 'new',
    component: RecipeCreate
  },
  {
    path: 'recipes',
    component: AllRecipesOverview
  },
  {
    path: 'search',
    component: SmartSearch
  },
  {
    path: '**',
    redirectTo: 'recipes'
  }
];
