import { openDB, DBSchema, IDBPDatabase } from "idb";

export interface WorkoutPlan {
  id: string;
  name: string;
  schedule: DayPlan[];
  created_at: string;
  updated_at: string;
  generated: boolean;
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
}

export interface DayPlan {
  day: string;
  focus: string;
  exercises: Exercise[];
}

export interface WorkoutLog {
  id: string;
  exercise_name: string;
  sets: number;
  reps: number;
  weight: number;
  date: string;
  notes?: string;
}

export interface Progress {
  id: string;
  weight: number;
  body_fat?: number;
  recorded_at: string;
}

interface FlexioDB extends DBSchema {
  workout_plans: {
    key: string;
    value: WorkoutPlan;
  };
  workout_logs: {
    key: string;
    value: WorkoutLog;
    indexes: { by_date: string };
  };
  progress: {
    key: string;
    value: Progress;
    indexes: { by_date: string };
  };
}

let dbPromise: Promise<IDBPDatabase<FlexioDB>> | null = null;

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<FlexioDB>("flexio-db", 1, {
      upgrade(db) {
        db.createObjectStore("workout_plans", { keyPath: "id" });
        const logStore = db.createObjectStore("workout_logs", { keyPath: "id" });
        logStore.createIndex("by_date", "date");
        const progressStore = db.createObjectStore("progress", { keyPath: "id" });
        progressStore.createIndex("by_date", "recorded_at");
      },
    });
  }
  return dbPromise;
}

// Workout Plans
export async function getPlans(): Promise<WorkoutPlan[]> {
  const db = await getDB();
  return db.getAll("workout_plans");
}

export async function getPlan(id: string): Promise<WorkoutPlan | undefined> {
  const db = await getDB();
  return db.get("workout_plans", id);
}

export async function savePlan(plan: WorkoutPlan): Promise<void> {
  const db = await getDB();
  await db.put("workout_plans", plan);
}

export async function deletePlan(id: string): Promise<void> {
  const db = await getDB();
  await db.delete("workout_plans", id);
}

// Workout Logs
export async function getLogs(): Promise<WorkoutLog[]> {
  const db = await getDB();
  return db.getAll("workout_logs");
}

export async function saveLog(log: WorkoutLog): Promise<void> {
  const db = await getDB();
  await db.put("workout_logs", log);
}

export async function deleteLog(id: string): Promise<void> {
  const db = await getDB();
  await db.delete("workout_logs", id);
}

// Progress
export async function getProgressEntries(): Promise<Progress[]> {
  const db = await getDB();
  return db.getAll("progress");
}

export async function saveProgress(entry: Progress): Promise<void> {
  const db = await getDB();
  await db.put("progress", entry);
}

export async function deleteProgress(id: string): Promise<void> {
  const db = await getDB();
  await db.delete("progress", id);
}
