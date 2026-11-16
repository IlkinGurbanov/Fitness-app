import type { ExerciseDetail } from "../types/ExerciseDetail";

const IMG1 = require("../../assets/ant1.jpg");
const IMG2 = require("../../assets/ant2.jpg");

export const MOCK_EXERCISE_DETAILS: Record<string, ExerciseDetail> = {
  "1": {
    id: "1",
    categoryLabel: "KUVVET · 3. EGZERSİZ",
    title: "Machine Chest Press",
    muscleTags: ["Göğüs", "Ön omuz", "Arka kol", "Makine"],
    image: IMG1,
    videoCaption: "Koçun anlatımı · 1:24",
    steps: [
      {
        id: "st1",
        title: "Oturuş",
        description:
          "Tutamaklar göğüs ortası hizasında olacak şekilde koltuğu ayarla.",
      },
      {
        id: "st2",
        title: "İtiş",
        description:
          "Nefes vererek kolları kilitlemeden ileri it, kürek kemiklerini geride tut.",
      },
      {
        id: "st3",
        title: "Dönüş",
        description: "2 saniyede kontrollü geri gel, ağırlığı yığma bırakma.",
      },
    ],
    coachNote: {
      text: "Omuzlar kulağa kalkıyorsa ağırlığı bir kademe düşür.",
    },
    target: {
      title: "Yarınki hedefin",
      summary: "47,5 kg · 4 set · 8–10 tekrar",
      delta: "+2,5 kg",
    },
    recentPerformance: [
      { id: "p1", dateLabel: "19 Eki", weight: 40, reps: 10 },
      { id: "p2", dateLabel: "26 Eki", weight: 42.5, reps: 10 },
      { id: "p3", dateLabel: "2 Kas", weight: 42.5, reps: 12, isRecord: true },
    ],
    history: [
      { id: "h1", dateLabel: "2 Kas", weight: 42.5, reps: 12, isRecord: true },
      { id: "h2", dateLabel: "26 Eki", weight: 42.5, reps: 10 },
      { id: "h3", dateLabel: "19 Eki", weight: 40, reps: 10 },
      { id: "h4", dateLabel: "12 Eki", weight: 40, reps: 9 },
      { id: "h5", dateLabel: "5 Eki", weight: 37.5, reps: 10 },
    ],
  },
  "2": {
    id: "2",
    categoryLabel: "KUVVET · 4. EGZERSİZ",
    title: "Incline Dumbbell Press",
    muscleTags: ["Üst göğüs", "Ön omuz", "Dumbbell"],
    image: IMG2,
    videoCaption: "Koçun anlatımı · 1:24",
    steps: [
      {
        id: "st1",
        title: "Oturuş",
        description: "Sehpayı 30º'ye ayarla, dumbbılları diz üstünde hazırla.",
      },
      {
        id: "st2",
        title: "İtiş",
        description: "Dirsekleri 45º açıyla tutarak dumbbılları yukarı it.",
      },
      {
        id: "st3",
        title: "Dönüş",
        description: "Göğüs hizasına kontrollü in, üstte birbirine çarptırma.",
      },
    ],
    coachNote: { text: "Alt noktada tam gerilme hisset, sekme yapma." },
    target: {
      title: "Yarınki hedefin",
      summary: "2 × 20 kg · 3 set · 10 tekrar",
      delta: "+2 kg",
    },
    recentPerformance: [
      { id: "p1", dateLabel: "19 Eki", weight: 16, reps: 10 },
      { id: "p2", dateLabel: "26 Eki", weight: 18, reps: 10 },
      { id: "p3", dateLabel: "2 Kas", weight: 18, reps: 11, isRecord: true },
    ],
    history: [
      { id: "h1", dateLabel: "2 Kas", weight: 18, reps: 11, isRecord: true },
      { id: "h2", dateLabel: "26 Eki", weight: 18, reps: 10 },
      { id: "h3", dateLabel: "19 Eki", weight: 16, reps: 10 },
    ],
  },
};

/** Id üzrə detal tapır; yoxdursa hərəkətin özündən default detal qurur. */
export function getExerciseDetail(
  id: string,
  fallback?: { title: string; image: ExerciseDetail["image"] }
): ExerciseDetail | null {
  const found = MOCK_EXERCISE_DETAILS[id];
  if (found) return found;

  const base = MOCK_EXERCISE_DETAILS["1"]!;
  if (!fallback) return base;

  return {
    ...base,
    id,
    title: fallback.title,
    image: fallback.image,
  };
}