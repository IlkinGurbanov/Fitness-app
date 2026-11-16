import type { WorkoutSummary } from "../types/WorkoutSummary";

export const MOCK_WORKOUT_SUMMARY: WorkoutSummary = {
  dayLabel: "PAZARTESİ · PUSH",
  title: "Antrenman tamam.",
  subtitle: "9 egzersizin 9'u, 23 setin 23'ü.",
  heroImage: require("../../assets/end.jpg"),
  stats: [
    { id: "duration", value: "52", unit: "dk", label: "Süre" },
    { id: "volume", value: "8.420", unit: "kg", label: "Toplam hacim" },
    { id: "sets", value: "23", unit: "set", label: "Tamamlanan" },
    { id: "records", value: "1", label: "Yeni rekor" },
  ],
  newRecord: {
    tagLabel: "YENİ REKOR",
    exerciseName: "Machine Chest Press",
    detail: "47,5 kg × 10 · önceki 42,5 × 12",
  },
  effortTitle: "NASIL GEÇTİ?",
  effortOptions: [
    { key: "veryEasy", label: "Çok hafif" },
    { key: "good", label: "İyi" },
    { key: "hard", label: "Zorlayıcı" },
    { key: "veryHard", label: "Çok ağır" },
  ],
  defaultEffort: "hard",
  noteLabel: "Koçuna not",
  notePlaceholder: "Antrenman hakkında not yaz...",
  initialNote: "Son set incline'da sol omuz biraz zorladı.",
  saveButtonLabel: "Kaydet ve bitir",
};