import { MuscleGroup } from "./exercisePool";

export interface SplitDay {
  focus: string;
  muscles: MuscleGroup[];
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function getSplit(daysPerWeek: number): SplitDay[] {
  if (daysPerWeek <= 2) {
    return ([
      { focus: "Full Body A", muscles: ["chest", "back", "legs", "core"] as MuscleGroup[] },
      { focus: "Full Body B", muscles: ["shoulders", "back", "legs", "core"] as MuscleGroup[] },
    ] as SplitDay[]).slice(0, daysPerWeek);
  }

  if (daysPerWeek === 3) {
    return [
      { focus: "Full Body A", muscles: ["chest", "back", "legs", "core"] as MuscleGroup[] },
      { focus: "Full Body B", muscles: ["shoulders", "biceps", "triceps", "legs"] as MuscleGroup[] },
      { focus: "Full Body C", muscles: ["back", "chest", "legs", "core"] as MuscleGroup[] },
    ];
  }

  if (daysPerWeek === 4) {
    return [
      { focus: "Upper A", muscles: ["chest", "back", "shoulders"] as MuscleGroup[] },
      { focus: "Lower A", muscles: ["legs", "glutes", "core"] as MuscleGroup[] },
      { focus: "Upper B", muscles: ["chest", "back", "biceps", "triceps"] as MuscleGroup[] },
      { focus: "Lower B", muscles: ["legs", "glutes", "core"] as MuscleGroup[] },
    ];
  }

  if (daysPerWeek === 5) {
    return [
      { focus: "Push", muscles: ["chest", "shoulders", "triceps"] as MuscleGroup[] },
      { focus: "Pull", muscles: ["back", "biceps"] as MuscleGroup[] },
      { focus: "Legs", muscles: ["legs", "glutes"] as MuscleGroup[] },
      { focus: "Push", muscles: ["chest", "shoulders", "triceps"] as MuscleGroup[] },
      { focus: "Pull & Core", muscles: ["back", "biceps", "core"] as MuscleGroup[] },
    ];
  }

  // 6+ days — PPL + rest
  return ([
    { focus: "Push", muscles: ["chest", "shoulders", "triceps"] as MuscleGroup[] },
    { focus: "Pull", muscles: ["back", "biceps"] as MuscleGroup[] },
    { focus: "Legs", muscles: ["legs", "glutes"] as MuscleGroup[] },
    { focus: "Push", muscles: ["chest", "shoulders", "triceps"] as MuscleGroup[] },
    { focus: "Pull", muscles: ["back", "biceps"] as MuscleGroup[] },
    { focus: "Legs & Core", muscles: ["legs", "glutes", "core"] as MuscleGroup[] },
    { focus: "Active Recovery", muscles: ["core"] as MuscleGroup[] },
  ] as SplitDay[]).slice(0, daysPerWeek);
}

export function assignDays(split: SplitDay[], daysPerWeek: number): { day: string; split: SplitDay }[] {
  // Spread workout days evenly across the week
  const schedule: { day: string; split: SplitDay }[] = [];
  const spacing = Math.floor(7 / daysPerWeek);
  for (let i = 0; i < daysPerWeek; i++) {
    const dayIndex = Math.min(i * spacing, 6);
    schedule.push({ day: DAYS[dayIndex], split: split[i] });
  }
  return schedule;
}
