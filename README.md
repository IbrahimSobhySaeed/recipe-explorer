# TheMealDB Angular App

A professional Angular 20 application for exploring recipes from TheMealDB API with full internationalization support (English & Arabic), error handling, and modern UI design.

## Features

- ✅ **Angular 20** with standalone components
- ✅ **Error Interceptor** for centralized HTTP error handling
- ✅ **Internationalization (i18n)** - English and Arabic support with RTL layout
- ✅ **Signals** used throughout services for reactive state management
- ✅ **RxJS** for reactive programming
- ✅ **Professional Multi-page Design** with modern UI
- ✅ **All TheMealDB API Endpoints** implemented:
  - Search meals by name
  - Search meals by first letter
  - Lookup meal details by ID
  - Get random meals
  - Browse by categories
  - Filter by category
  - Filter by area
  - Filter by ingredient
  - List all categories, areas, and ingredients

## Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── components/       # Header, Footer
│   │   ├── interceptors/    # Error interceptor
│   │   └── services/         # Core services (Error, Translation, TheMealDB)
│   ├── features/            # Feature modules
│   │   ├── home/
│   │   ├── search/
│   │   ├── categories/
│   │   ├── meal-detail/
│   │   ├── random/
│   │   ├── ingredients/
│   │   └── areas/
│   ├── shared/
│   │   └── components/      # Reusable components (MealCard)
│   ├── app.component.ts
│   └── app.routes.ts
└── styles.scss
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:4200`

## Usage

### Language Switching
Click the EN/AR buttons in the header to switch between English and Arabic. The layout will automatically adjust for RTL (Right-to-Left) when Arabic is selected.

### Navigation
- **Home**: Overview and quick access to all features
- **Search**: Search meals by name or browse by letter
- **Categories**: Browse meals by category
- **Random**: Get random meal suggestions
- **Ingredients**: Browse meals by ingredient
- **Areas**: Browse meals by geographical area

## Technologies Used

- Angular 20
- TypeScript 5.8+
- RxJS
- SCSS
- TheMealDB API

## API Information

This app uses TheMealDB API (https://www.themealdb.com/api.php) with the test API key "1". For production use, you'll need to become a supporter to get a production API key.

