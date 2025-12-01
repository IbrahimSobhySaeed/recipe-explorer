import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'search',
    loadComponent: () => import('./features/search/search.component').then(m => m.SearchComponent)
  },
  {
    path: 'categories',
    loadComponent: () => import('./features/categories/categories.component').then(m => m.CategoriesComponent)
  },
  {
    path: 'category/:category',
    loadComponent: () => import('./features/category-detail/category-detail.component').then(m => m.CategoryDetailComponent)
  },
  {
    path: 'meal/:id',
    loadComponent: () => import('./features/meal-detail/meal-detail.component').then(m => m.MealDetailComponent)
  },
  {
    path: 'random',
    loadComponent: () => import('./features/random/random.component').then(m => m.RandomComponent)
  },
  {
    path: 'ingredients',
    loadComponent: () => import('./features/ingredients/ingredients.component').then(m => m.IngredientsComponent)
  },
  {
    path: 'ingredient/:ingredient',
    loadComponent: () => import('./features/ingredient-detail/ingredient-detail.component').then(m => m.IngredientDetailComponent)
  },
  {
    path: 'areas',
    loadComponent: () => import('./features/areas/areas.component').then(m => m.AreasComponent)
  },
  {
    path: 'area/:area',
    loadComponent: () => import('./features/area-detail/area-detail.component').then(m => m.AreaDetailComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];

