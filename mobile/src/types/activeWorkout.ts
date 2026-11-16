export interface ExerciseSet {
  id: string;
  previous: string;
  weight: string;
  reps: string;
  completed: boolean;
}

export interface ActiveExerciseItem {
  id: string;
  title: string;
  subtitle: string;
  image: any;
  duration: string;
  sets: ExerciseSet[];
  coachNote: string;
}