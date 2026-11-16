import type { ImageSourcePropType } from "react-native";

/** "Nasıl geçti?" seçimləri */
export type EffortRating = "veryEasy" | "good" | "hard" | "veryHard";

export interface EffortOption {
  key: EffortRating;
  label: string; // "Çok hafif" | "İyi" | "Zorlayıcı" | "Çok ağır"
}

/** 2×2 statistika kartları (Süre, Toplam hacim, Tamamlanan, Yeni rekor) */
export interface WorkoutSummaryStat {
  id: string;
  value: string; // "52"
  unit?: string; // "dk"
  label: string; // "Süre"
}

/** "Yeni rekor" kartı */
export interface WorkoutSummaryRecord {
  tagLabel: string; // "YENİ REKOR"
  exerciseName: string; // "Machine Chest Press"
  detail: string; // "47,5 kg × 10 · önceki 42,5 × 12"
}

export interface WorkoutSummary {
  dayLabel: string; // "PAZARTESİ · PUSH"
  title: string; // "Antrenman tamam."
  subtitle: string; // "9 egzersizin 9'u, 23 setin 23'ü."
  heroImage: ImageSourcePropType;
  stats: WorkoutSummaryStat[];
  newRecord: WorkoutSummaryRecord | null;
  effortTitle: string; // "NASIL GEÇTİ?"
  effortOptions: EffortOption[];
  defaultEffort: EffortRating;
  noteLabel: string; // "Koçuna not"
  notePlaceholder: string;
  initialNote: string;
  saveButtonLabel: string; // "Kaydet ve bitir"
}

/** Kaydet və bitir basanda ötürülən nəticə */
export interface WorkoutSummaryResult {
  effort: EffortRating;
  note: string;
}