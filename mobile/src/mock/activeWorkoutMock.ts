import type { ActiveExerciseItem, ExerciseSet } from "../types/activeWorkout";

const IMG1 = require("../../assets/ant1.jpg");
const IMG2 = require("../../assets/ant2.jpg");

const makeSets = (
  prefix: string,
  prev: string[],
  weight: string,
  reps: string,
  doneCount = 0
): ExerciseSet[] =>
  prev.map((p, i) => ({
    id: `${prefix}-s${i + 1}`,
    previous: p,
    weight,
    reps,
    completed: i < doneCount,
  }));

// Dizayndakı kimi 9 hərəkət (şəkillər hələlik təkrar istifadə olunur)
export const MOCK_ACTIVE_EXERCISES: ActiveExerciseItem[] = [
  {
    id: "1",
    title: "Machine Chest Press",
    subtitle: "Göğüs • ön omuz • arka kol • hedef 47,5 kg × 8–10",
    image: IMG1,
    duration: "1:24",
    sets: [
      { id: "1-s1", previous: "42,5 × 12", weight: "47,5", reps: "10", completed: true },
      { id: "1-s2", previous: "42,5 × 10", weight: "47,5", reps: "9", completed: true },
      { id: "1-s3", previous: "42,5 × 10", weight: "47,5", reps: "10", completed: false },
      { id: "1-s4", previous: "42,5 × 9", weight: "47,5", reps: "10", completed: false },
    ],
    coachNote: "Son sette 1–2 tekrar yedekte bırak. Dirsekler 45º.",
  },
  {
    id: "2",
    title: "Incline Dumbbell Press",
    subtitle: "Üst göğüs • ön omuz • hedef 2 × 20 kg × 10",
    image: IMG2,
    duration: "1:24",
    sets: makeSets("2", ["2 × 18 × 10", "2 × 18 × 10", "2 × 18 × 9"], "20", "10"),
    coachNote: "Sehpa 30º. Dumbbılları göğüs hizasında indir, üstte birbirine çarptırma.",
  },
  {
    id: "3",
    title: "Shoulder Press",
    subtitle: "Omuz • arka kol • hedef 3 × 10",
    image: IMG1,
    duration: "1:10",
    sets: makeSets("3", ["16 × 10", "16 × 10", "16 × 9"], "18", "10"),
    coachNote: "Belini kavisleme, karnı sık.",
  },
  {
    id: "4",
    title: "Lateral Raise",
    subtitle: "Yan omuz • hedef 3 × 12",
    image: IMG2,
    duration: "0:58",
    sets: makeSets("4", ["8 × 12", "8 × 12", "8 × 11"], "10", "12"),
    coachNote: "Dirsekler hafif bükülü, omuz hizasında dur.",
  },
  {
    id: "5",
    title: "Cable Fly",
    subtitle: "Göğüs • hedef 3 × 12",
    image: IMG1,
    duration: "1:05",
    sets: makeSets("5", ["12 × 12", "12 × 12", "12 × 10"], "14", "12"),
    coachNote: "Hareketin sonunda 1 saniye sık.",
  },
  {
    id: "6",
    title: "Triceps Pushdown",
    subtitle: "Arka kol • hedef 3 × 12",
    image: IMG2,
    duration: "0:52",
    sets: makeSets("6", ["25 × 12", "25 × 12", "25 × 10"], "27,5", "12"),
    coachNote: "Dirsekler gövdeye sabit.",
  },
  {
    id: "7",
    title: "Overhead Extension",
    subtitle: "Arka kol • hedef 3 × 10",
    image: IMG1,
    duration: "0:49",
    sets: makeSets("7", ["20 × 10", "20 × 10", "20 × 9"], "22", "10"),
    coachNote: "Tam gerilme, kontrollü iniş.",
  },
  {
    id: "8",
    title: "Dips",
    subtitle: "Göğüs • arka kol • hedef 3 × 8",
    image: IMG2,
    duration: "0:45",
    sets: makeSets("8", ["BW × 8", "BW × 8", "BW × 7"], "BW", "8"),
    coachNote: "Hafif öne eğil, omuzları aşağıda tut.",
  },
  {
    id: "9",
    title: "Plank",
    subtitle: "Karın • hedef 3 × 45 sn",
    image: IMG1,
    duration: "0:45",
    sets: makeSets("9", ["40 sn", "40 sn", "35 sn"], "-", "45"),
    coachNote: "Kalça düz, nefes almayı unutma.",
  },
];