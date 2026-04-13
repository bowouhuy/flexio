"use client";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { getLogs, saveLog, deleteLog, WorkoutLog } from "@/lib/db";

function groupByDate(logs: WorkoutLog[]): Record<string, WorkoutLog[]> {
  return logs.reduce((acc, log) => {
    const date = log.date.split("T")[0];
    if (!acc[date]) acc[date] = [];
    acc[date].push(log);
    return acc;
  }, {} as Record<string, WorkoutLog[]>);
}

export default function LogPage() {
  const [logs, setLogs] = useState<WorkoutLog[]>([]);
  const [form, setForm] = useState({ exercise_name: "", sets: 3, reps: 10, weight: 0, notes: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getLogs().then((l) => setLogs(l.sort((a, b) => b.date.localeCompare(a.date))));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const log: WorkoutLog = {
      id: uuidv4(),
      ...form,
      date: new Date().toISOString(),
    };
    await saveLog(log);
    setLogs((prev) => [log, ...prev]);
    setForm({ exercise_name: "", sets: 3, reps: 10, weight: 0, notes: "" });
    setSaving(false);
  }

  async function handleDelete(id: string) {
    await deleteLog(id);
    setLogs((prev) => prev.filter((l) => l.id !== id));
  }

  const grouped = groupByDate(logs);
  const sortedDates = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  return (
    <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
      <h1 className="text-2xl font-bold">Log Workout</h1>

      {/* Log form */}
      <form onSubmit={handleSubmit} className="bg-slate-800 rounded-2xl p-4 space-y-3">
        <div>
          <label className="text-xs font-semibold text-slate-400 uppercase">Exercise</label>
          <input
            required
            value={form.exercise_name}
            onChange={(e) => setForm((f) => ({ ...f, exercise_name: e.target.value }))}
            placeholder="e.g. Bench Press"
            className="mt-1 w-full bg-slate-700 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {(["sets", "reps", "weight"] as const).map((field) => (
            <div key={field}>
              <label className="text-xs font-semibold text-slate-400 uppercase">{field}</label>
              <input
                type="number"
                min={0}
                step={field === "weight" ? 0.5 : 1}
                value={form[field]}
                onChange={(e) => setForm((f) => ({ ...f, [field]: Number(e.target.value) }))}
                className="mt-1 w-full bg-slate-700 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          ))}
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-400 uppercase">Notes (optional)</label>
          <input
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            placeholder="Any notes..."
            className="mt-1 w-full bg-slate-700 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl py-2.5 font-semibold text-sm transition-colors"
        >
          {saving ? "Saving..." : "Log Set"}
        </button>
      </form>

      {/* History */}
      {sortedDates.length > 0 ? (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">History</h2>
          {sortedDates.map((date) => (
            <div key={date} className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase">
                {new Date(date + "T12:00:00").toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                })}
              </p>
              <div className="bg-slate-800 rounded-xl overflow-hidden">
                {grouped[date].map((log, i) => (
                  <div
                    key={log.id}
                    className={`flex items-center justify-between px-3 py-2.5 text-sm ${
                      i !== grouped[date].length - 1 ? "border-b border-slate-700" : ""
                    }`}
                  >
                    <div>
                      <span className="font-medium">{log.exercise_name}</span>
                      <span className="ml-2 text-slate-400">
                        {log.sets}×{log.reps} @ {log.weight}kg
                      </span>
                      {log.notes && <p className="text-xs text-slate-500 mt-0.5">{log.notes}</p>}
                    </div>
                    <button
                      onClick={() => handleDelete(log.id)}
                      className="text-slate-600 hover:text-red-400 transition-colors ml-2"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-slate-500">
          <p className="text-3xl mb-2">✏️</p>
          <p>No logs yet. Start tracking your workouts!</p>
        </div>
      )}
    </div>
  );
}
