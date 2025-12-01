import { Injectable, signal, computed } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';

const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';
const API_KEY = '1';

export interface Meal {
  idMeal: string;
  strMeal: string;
  strDrinkAlternate?: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags?: string;
  strYoutube?: string;
  strIngredient1?: string;
  strIngredient2?: string;
  strIngredient3?: string;
  strIngredient4?: string;
  strIngredient5?: string;
  strIngredient6?: string;
  strIngredient7?: string;
  strIngredient8?: string;
  strIngredient9?: string;
  strIngredient10?: string;
  strIngredient11?: string;
  strIngredient12?: string;
  strIngredient13?: string;
  strIngredient14?: string;
  strIngredient15?: string;
  strIngredient16?: string;
  strIngredient17?: string;
  strIngredient18?: string;
  strIngredient19?: string;
  strIngredient20?: string;
  strMeasure1?: string;
  strMeasure2?: string;
  strMeasure3?: string;
  strMeasure4?: string;
  strMeasure5?: string;
  strMeasure6?: string;
  strMeasure7?: string;
  strMeasure8?: string;
  strMeasure9?: string;
  strMeasure10?: string;
  strMeasure11?: string;
  strMeasure12?: string;
  strMeasure13?: string;
  strMeasure14?: string;
  strMeasure15?: string;
  strMeasure16?: string;
  strMeasure17?: string;
  strMeasure18?: string;
  strMeasure19?: string;
  strMeasure20?: string;
  strSource?: string;
  strImageSource?: string;
  strCreativeCommonsConfirmed?: string;
  dateModified?: string;
}

export interface MealResponse {
  meals: Meal[] | null;
}

export interface Category {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

export interface CategoriesResponse {
  categories: Category[];
}

export interface Ingredient {
  idIngredient: string;
  strIngredient: string;
  strDescription?: string;
  strType?: string;
}

export interface Area {
  strArea: string;
}

@Injectable({
  providedIn: 'root'
})
export class TheMealDbService {
  private loadingSignal = signal<boolean>(false);
  private mealsSignal = signal<Meal[]>([]);
  private categoriesSignal = signal<Category[]>([]);
  private ingredientsSignal = signal<Ingredient[]>([]);
  private areasSignal = signal<Area[]>([]);
  private selectedMealSignal = signal<Meal | null>(null);

  loading = this.loadingSignal.asReadonly();
  meals = this.mealsSignal.asReadonly();
  categories = this.categoriesSignal.asReadonly();
  ingredients = this.ingredientsSignal.asReadonly();
  areas = this.areasSignal.asReadonly();
  selectedMeal = this.selectedMealSignal.asReadonly();

  hasMeals = computed(() => this.mealsSignal().length > 0);

  constructor(private http: HttpClient) {
    this.loadCategories();
    this.loadIngredients();
    this.loadAreas();
  }

  // Search meal by name
  searchMealByName(name: string): Observable<Meal[]> {
    this.loadingSignal.set(true);
    const params = new HttpParams().set('s', name);
    return this.http.get<MealResponse>(`${API_BASE_URL}/search.php`, { params })
      .pipe(
        map(response => response.meals || []),
        tap(meals => {
          this.mealsSignal.set(meals);
          this.loadingSignal.set(false);
        })
      );
  }

  // List all meals by first letter
  searchMealByLetter(letter: string): Observable<Meal[]> {
    this.loadingSignal.set(true);
    const params = new HttpParams().set('f', letter);
    return this.http.get<MealResponse>(`${API_BASE_URL}/search.php`, { params })
      .pipe(
        map(response => response.meals || []),
        tap(meals => {
          this.mealsSignal.set(meals);
          this.loadingSignal.set(false);
        })
      );
  }

  // Lookup full meal details by id
  getMealById(id: string): Observable<Meal | null> {
    this.loadingSignal.set(true);
    const params = new HttpParams().set('i', id);
    return this.http.get<MealResponse>(`${API_BASE_URL}/lookup.php`, { params })
      .pipe(
        map(response => {
          const meal = response.meals?.[0] || null;
          if (meal) {
            this.selectedMealSignal.set(meal);
          }
          this.loadingSignal.set(false);
          return meal;
        })
      );
  }

  // Lookup a single random meal
  getRandomMeal(): Observable<Meal> {
    this.loadingSignal.set(true);
    return this.http.get<MealResponse>(`${API_BASE_URL}/random.php`)
      .pipe(
        map(response => {
          const meal = response.meals?.[0];
          if (meal) {
            this.selectedMealSignal.set(meal);
          }
          this.loadingSignal.set(false);
          return meal!;
        })
      );
  }

  // List all meal categories
  loadCategories(): void {
    this.http.get<CategoriesResponse>(`${API_BASE_URL}/categories.php`)
      .pipe(
        map(response => response.categories || [])
      )
      .subscribe(categories => {
        this.categoriesSignal.set(categories);
      });
  }

  // Filter by Category
  filterByCategory(category: string): Observable<Meal[]> {
    this.loadingSignal.set(true);
    const params = new HttpParams().set('c', category);
    return this.http.get<MealResponse>(`${API_BASE_URL}/filter.php`, { params })
      .pipe(
        map(response => response.meals || []),
        tap(meals => {
          this.mealsSignal.set(meals);
          this.loadingSignal.set(false);
        })
      );
  }

  // Filter by Area
  filterByArea(area: string): Observable<Meal[]> {
    this.loadingSignal.set(true);
    const params = new HttpParams().set('a', area);
    return this.http.get<MealResponse>(`${API_BASE_URL}/filter.php`, { params })
      .pipe(
        map(response => response.meals || []),
        tap(meals => {
          this.mealsSignal.set(meals);
          this.loadingSignal.set(false);
        })
      );
  }

  // Filter by main ingredient
  filterByIngredient(ingredient: string): Observable<Meal[]> {
    this.loadingSignal.set(true);
    const params = new HttpParams().set('i', ingredient);
    return this.http.get<MealResponse>(`${API_BASE_URL}/filter.php`, { params })
      .pipe(
        map(response => response.meals || []),
        tap(meals => {
          this.mealsSignal.set(meals);
          this.loadingSignal.set(false);
        })
      );
  }

  // List all Categories
  getCategoriesList(): Observable<string[]> {
    const params = new HttpParams().set('c', 'list');
    return this.http.get<{ meals: Array<{ strCategory: string }> }>(`${API_BASE_URL}/list.php`, { params })
      .pipe(
        map(response => response.meals.map(item => item.strCategory))
      );
  }

  // List all Areas
  loadAreas(): void {
    const params = new HttpParams().set('a', 'list');
    this.http.get<{ meals: Array<{ strArea: string }> }>(`${API_BASE_URL}/list.php`, { params })
      .pipe(
        map(response => response.meals.map(item => ({ strArea: item.strArea })))
      )
      .subscribe(areas => {
        this.areasSignal.set(areas);
      });
  }

  // List all Ingredients
  loadIngredients(): void {
    const params = new HttpParams().set('i', 'list');
    this.http.get<{ meals: Array<{ strIngredient: string; idIngredient: string }> }>(`${API_BASE_URL}/list.php`, { params })
      .pipe(
        map(response => response.meals.map(item => ({
          idIngredient: item.idIngredient,
          strIngredient: item.strIngredient
        })))
      )
      .subscribe(ingredients => {
        this.ingredientsSignal.set(ingredients);
      });
  }

  // Get meal ingredients with measures
  getMealIngredients(meal: Meal): Array<{ ingredient: string; measure: string }> {
    const ingredients: Array<{ ingredient: string; measure: string }> = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}` as keyof Meal] as string;
      const measure = meal[`strMeasure${i}` as keyof Meal] as string;
      if (ingredient && ingredient.trim()) {
        ingredients.push({
          ingredient: ingredient.trim(),
          measure: (measure || '').trim()
        });
      }
    }
    return ingredients;
  }

  clearMeals(): void {
    this.mealsSignal.set([]);
  }

  clearSelectedMeal(): void {
    this.selectedMealSignal.set(null);
  }
}

