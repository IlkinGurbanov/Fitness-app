import type { ImageSourcePropType } from 'react-native';

export type NutritionPlanType = 'A' | 'B';

export interface MacroNutrient {
  current: number;
  total: number;
}

export interface NutritionOverview {
  yenen: number;
  kalan: number;
  totalGoal: number;
  yakilan: number;

  protein: MacroNutrient;
  carb: MacroNutrient;
  fat: MacroNutrient;
}

export interface MealItem {
  id: string;
  title: string;
  time: string;
  description: string;
  calories: number;
  isCompleted: boolean;
  image?: ImageSourcePropType;
  isSupplement?: boolean;
}

export interface NutritionPlanData {
  planType: NutritionPlanType;

  overview: NutritionOverview;

  coachNote: {
    title: string;
    time: string;
    message: string;
  };

  meals: MealItem[];

  planNotesText: string;
}