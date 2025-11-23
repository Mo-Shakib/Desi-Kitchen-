export interface Ingredient {
  id: string;
  name: string;
  category: 'Spices' | 'Proteins' | 'Vegetables' | 'Grains' | 'Staples' | 'Dairy';
}

export interface Recipe {
  id: number;
  name: string;
  englishName?: string; // Transliteration explanation
  category: 'Breakfast' | 'Main' | 'Snack' | 'Side';
  ingredients: string[]; // List of ingredient names matching Ingredient.name
  instructions: string;
  tags: string[];
  isSpecial?: boolean; // For complex dishes like Kacchi
}

export interface RecipeMatch extends Recipe {
  missingIngredients: string[];
  matchPercentage: number;
  status: 'Cook Now' | 'Almost There' | 'Shopping Needed';
}

export type DayOfWeek = 'Saturday' | 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';

export type MealType = 'Breakfast' | 'Lunch' | 'Dinner';

export interface WeeklyPlan {
  [day: string]: {
    [meal in MealType]?: number; // Recipe ID
  };
}
