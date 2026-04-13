export type MuscleGroup =
  | "chest"
  | "back"
  | "shoulders"
  | "biceps"
  | "triceps"
  | "legs"
  | "glutes"
  | "core"
  | "full_body";

export interface ExerciseTemplate {
  name: string;
  muscle: MuscleGroup;
}

export const exercisePool: Record<MuscleGroup, ExerciseTemplate[]> = {
  chest: [
    { name: "Bench Press", muscle: "chest" },
    { name: "Incline Dumbbell Press", muscle: "chest" },
    { name: "Cable Fly", muscle: "chest" },
    { name: "Push Up", muscle: "chest" },
    { name: "Dips", muscle: "chest" },
  ],
  back: [
    { name: "Pull Up", muscle: "back" },
    { name: "Barbell Row", muscle: "back" },
    { name: "Lat Pulldown", muscle: "back" },
    { name: "Cable Row", muscle: "back" },
    { name: "Deadlift", muscle: "back" },
  ],
  shoulders: [
    { name: "Overhead Press", muscle: "shoulders" },
    { name: "Lateral Raise", muscle: "shoulders" },
    { name: "Front Raise", muscle: "shoulders" },
    { name: "Face Pull", muscle: "shoulders" },
  ],
  biceps: [
    { name: "Barbell Curl", muscle: "biceps" },
    { name: "Hammer Curl", muscle: "biceps" },
    { name: "Incline Dumbbell Curl", muscle: "biceps" },
  ],
  triceps: [
    { name: "Tricep Pushdown", muscle: "triceps" },
    { name: "Skull Crusher", muscle: "triceps" },
    { name: "Overhead Tricep Extension", muscle: "triceps" },
  ],
  legs: [
    { name: "Squat", muscle: "legs" },
    { name: "Leg Press", muscle: "legs" },
    { name: "Romanian Deadlift", muscle: "legs" },
    { name: "Leg Curl", muscle: "legs" },
    { name: "Leg Extension", muscle: "legs" },
    { name: "Calf Raise", muscle: "legs" },
    { name: "Lunges", muscle: "legs" },
  ],
  glutes: [
    { name: "Hip Thrust", muscle: "glutes" },
    { name: "Glute Bridge", muscle: "glutes" },
    { name: "Cable Kickback", muscle: "glutes" },
  ],
  core: [
    { name: "Plank", muscle: "core" },
    { name: "Hanging Leg Raise", muscle: "core" },
    { name: "Cable Crunch", muscle: "core" },
    { name: "Ab Wheel Rollout", muscle: "core" },
  ],
  full_body: [
    { name: "Deadlift", muscle: "full_body" },
    { name: "Clean and Press", muscle: "full_body" },
    { name: "Kettlebell Swing", muscle: "full_body" },
    { name: "Burpee", muscle: "full_body" },
    { name: "Turkish Get-Up", muscle: "full_body" },
  ],
};

export function pickExercises(muscle: MuscleGroup, count: number): ExerciseTemplate[] {
  const pool = exercisePool[muscle];
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, pool.length));
}
