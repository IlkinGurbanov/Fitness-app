import type { ImageSourcePropType } from "react-native";

/** "Nasıl yapılır" tabındakı addım (Oturuş / İtiş / Dönüş) */
export interface ExerciseStep {
  id: string;
  title: string;
  description: string;
}

/** Koçun notu kartı */
export interface ExerciseCoachNote {
  text: string;
}

/** "Yarınki hedefin" kartı */
export interface ExerciseTarget {
  title: string; // "Yarınki hedefin"
  summary: string; // "47,5 kg · 4 set · 8–10 tekrar"
  delta: string; // "+2,5 kg"
}

/** "Son performans" və "Geçmiş" siyahısındakı bir sətir */
export interface ExercisePerformanceEntry {
  id: string;
  dateLabel: string; // "19 Eki"
  weight: number; // kg
  reps: number;
  isRecord?: boolean;
}

export type ExerciseDetailTab = "howTo" | "history";

export interface ExerciseDetail {
  id: string; // ActiveExerciseItem.id ilə eyni
  categoryLabel: string; // "KUVVET · 3. EGZERSİZ"
  title: string;
  muscleTags: string[];
  image: ImageSourcePropType;
  videoCaption: string; // "Koçun anlatımı · 1:24"
  steps: ExerciseStep[];
  coachNote: ExerciseCoachNote;
  target: ExerciseTarget;
  recentPerformance: ExercisePerformanceEntry[];
  history: ExercisePerformanceEntry[];
}