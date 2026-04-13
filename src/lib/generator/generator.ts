import { v4 as uuidv4 } from "uuid";
import { WorkoutPlan, DayPlan, Exercise } from "../db";
import { Goal, Experience, getRules } from "./rules";
import { getSplit, assignDays } from "./split";
import { pickExercises } from "./exercisePool";

export interface GeneratorInput {
  goal: Goal;
  days_per_week: number;
  experience: Experience;
  name?: string;
}

export function generatePlan(input: GeneratorInput): WorkoutPlan {
  const { goal, days_per_week, experience } = input;
  const rules = getRules(goal, experience);
  const split = getSplit(days_per_week);
  const assigned = assignDays(split, days_per_week);

  const schedule: DayPlan[] = assigned.map(({ day, split: splitDay }) => {
    const exercises: Exercise[] = splitDay.muscles.flatMap((muscle) => {
      const templates = pickExercises(muscle, rules.exercisesPerMuscle);
      return templates.map((t) => ({
        name: t.name,
        sets: rules.sets,
        reps: rules.reps,
      }));
    });

    return {
      day,
      focus: splitDay.focus,
      exercises,
    };
  });

  const goalLabel = { muscle_gain: "Muscle Gain", strength: "Strength", fat_loss: "Fat Loss" }[goal];
  const now = new Date().toISOString();

  return {
    id: uuidv4(),
    name: input.name || `${goalLabel} — ${days_per_week}x/week`,
    schedule,
    created_at: now,
    updated_at: now,
    generated: true,
  };
}

export type { Goal, Experience };
