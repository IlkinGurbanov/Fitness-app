
import type { ImageSourcePropType } from "react-native";

// Workout day types
export type WorkoutDayType = "workout" | "rest";

// Week day keys
export type WorkoutDayKey =
  | "PZT"
  | "SAL"
  | "ÇAR"
  | "PER"
  | "CUM"
  | "CMT"
  | "PAZ";

// Individual exercise
export interface ExerciseItem {
  id: string;
  numberStr: string;
  title: string;
  details: string;
  image?: ImageSourcePropType;
}

// Exercise section groups
export interface WorkoutSectionGroup {
  categoryTitle: string;
  countText: string;
  exercises: ExerciseItem[];
}

// Workout day details
export interface WorkoutDayDetail {
  dayKey: WorkoutDayKey;
  dayNumber: number;
  type: WorkoutDayType;

  // Workout day information
  badgeText?: string;
  title?: string;
  subtitle?: string;
  coverImage?: ImageSourcePropType;

  // Rest day information
  restTitle?: string;
  restSubtitle?: string;

  // Exercise sections
  sections: WorkoutSectionGroup[];

  // Bottom action button
  buttonText: string;
  isRestButton?: boolean;
}

// Weekly workout plan
export type WorkoutWeekPlan = WorkoutDayDetail[];
