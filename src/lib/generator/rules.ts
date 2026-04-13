export type Goal = "muscle_gain" | "strength" | "fat_loss";
export type Experience = "beginner" | "intermediate" | "advanced";

export interface GoalRules {
  sets: number;
  reps: string;
  exercisesPerMuscle: number;
}

export function getRules(goal: Goal, experience: Experience): GoalRules {
  const expMultiplier = experience === "beginner" ? 0 : experience === "intermediate" ? 1 : 2;

  switch (goal) {
    case "muscle_gain":
      return {
        sets: 3 + Math.min(expMultiplier, 2),
        reps: "8-12",
        exercisesPerMuscle: 2 + Math.min(expMultiplier, 2),
      };
    case "strength":
      return {
        sets: 4 + Math.min(expMultiplier, 2),
        reps: "3-6",
        exercisesPerMuscle: 1 + Math.min(expMultiplier, 2),
      };
    case "fat_loss":
      return {
        sets: 2 + Math.min(expMultiplier, 2),
        reps: "12-15",
        exercisesPerMuscle: 2 + Math.min(expMultiplier, 2),
      };
  }
}
