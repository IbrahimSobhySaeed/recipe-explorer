import { Injectable, signal, computed } from '@angular/core';

export type Language = 'en' | 'ar';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private currentLanguage = signal<Language>('en');

  language = this.currentLanguage.asReadonly();
  isRtl = computed(() => this.currentLanguage() === 'ar');

  private translations: Record<Language, Record<string, string>> = {
    en: {
      'app.title': 'TheMealDB Recipes',
      'nav.home': 'Home',
      'nav.search': 'Search',
      'nav.categories': 'Categories',
      'nav.random': 'Random Meal',
      'nav.ingredients': 'Ingredients',
      'nav.areas': 'Areas',
      'home.welcome': 'Welcome to TheMealDB',
      'home.subtitle': 'Discover amazing recipes from around the world',
      'search.placeholder': 'Search for meals...',
      'search.button': 'Search',
      'search.byLetter': 'Search by Letter',
      'categories.title': 'Meal Categories',
      'meal.details': 'Meal Details',
      'meal.instructions': 'Instructions',
      'meal.ingredients': 'Ingredients',
      'meal.area': 'Area',
      'meal.category': 'Category',
      'meal.tags': 'Tags',
      'random.title': 'Random Meal',
      'random.new': 'Get Another Random Meal',
      'ingredients.title': 'Ingredients',
      'areas.title': 'Areas',
      'error.loading': 'Error loading data',
      'error.noResults': 'No results found',
      'loading': 'Loading...',
      'view.details': 'View Details',
      'back': 'Back',
      'filter.byCategory': 'Filter by Category',
      'filter.byArea': 'Filter by Area',
      'filter.byIngredient': 'Filter by Ingredient',
      'all': 'All'
    },
    ar: {
      'app.title': 'وصفات TheMealDB',
      'nav.home': 'الرئيسية',
      'nav.search': 'بحث',
      'nav.categories': 'الفئات',
      'nav.random': 'وجبة عشوائية',
      'nav.ingredients': 'المكونات',
      'nav.areas': 'المناطق',
      'home.welcome': 'مرحباً بك في TheMealDB',
      'home.subtitle': 'اكتشف وصفات رائعة من جميع أنحاء العالم',
      'search.placeholder': 'ابحث عن وجبات...',
      'search.button': 'بحث',
      'search.byLetter': 'البحث بالحرف',
      'categories.title': 'فئات الوجبات',
      'meal.details': 'تفاصيل الوجبة',
      'meal.instructions': 'التعليمات',
      'meal.ingredients': 'المكونات',
      'meal.area': 'المنطقة',
      'meal.category': 'الفئة',
      'meal.tags': 'العلامات',
      'random.title': 'وجبة عشوائية',
      'random.new': 'احصل على وجبة عشوائية أخرى',
      'ingredients.title': 'المكونات',
      'areas.title': 'المناطق',
      'error.loading': 'خطأ في تحميل البيانات',
      'error.noResults': 'لم يتم العثور على نتائج',
      'loading': 'جاري التحميل...',
      'view.details': 'عرض التفاصيل',
      'back': 'رجوع',
      'filter.byCategory': 'تصفية حسب الفئة',
      'filter.byArea': 'تصفية حسب المنطقة',
      'filter.byIngredient': 'تصفية حسب المكون',
      'all': 'الكل'
    }
  };

  translate(key: string): string {
    const lang = this.currentLanguage();
    return this.translations[lang]?.[key] || key;
  }

  setLanguage(lang: Language): void {
    this.currentLanguage.set(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  getCurrentLanguage(): Language {
    return this.currentLanguage();
  }
}

