"use client";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import {
  getProgressEntries,
  saveProgress,
  deleteProgress,
  getLogs,
  Progress,
  WorkoutLog,
} from "@/lib/db";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function getPRs(logs: WorkoutLog[]): Record<string, { weight: number; date: string }> {
  const prs: Record<string, { weight: number; date: string }> = {};
  for (const log of logs) {
    const key = log.exercise_name;
    if (!prs[key] || log.weight > prs[key].weight) {
      prs[key] = { weight: log.weight, date: log.date };
    }
  }
  return prs;
}

export default function ProgressPage() {
  const [entries, setEntries] = useState<Progress[]>([]);
  const [logs, setLogs] = useState<WorkoutLog[]>([]);
  const [form, setForm] = useState({ weight: "", body_fat: "" });
  const [tab, setTab] = useState<"body" | "prs">("body");

  useEffect(() => {
    getProgressEntries().then((e) =>
      setEntries(e.sort((a, b) => a.recorded_at.localeCompare(b.recorded_at)))
    );
    getLogs().then(setLogs);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const entry: Progress = {
      id: uuidv4(),
      weight: Number(form.weight),
      body_fat: form.body_fat ? Number(form.body_fat) : undefined,
      recorded_at: new Date().toISOString(),
    };
    await saveProgress(entry);
    setEntries((prev) => [...prev, entry].sort((a, b) => a.recorded_at.localeCompare(b.recorded_at)));
    setForm({ weight: "", body_fat: "" });
  }

  async function handleDelete(id: string) {
    await deleteProgress(id);
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }

  const chartData = entries.map((e) => ({
    date: new Date(e.recorded_at).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    weight: e.weight,
    body_fat: e.body_fat,
  }));

  const prs = getPRs(logs);
  const prList = Object.entries(prs).sort((a, b) => b[1].weight - a[1].weight);

  return (
    <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
      <h1 className="text-2xl font-bold">Progress</h1>

      {/* Tabs */}
      <div className="flex gap-2 bg-slate-800 rounded-xl p-1">
        {(["body", "prs"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              tab === t ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {t === "body" ? "Body Metrics" : "Personal Records"}
          </button>
        ))}
      </div>

      {tab === "body" && (
        <>
          {/* Add entry form */}
          <form onSubmit={handleSubmit} className="bg-slate-800 rounded-2xl p-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-400 uppercase">Weight (kg)</label>
                <input
                  required
                  type="number"
                  step="0.1"
                  min={0}
                  value={form.weight}
                  onChange={(e) => setForm((f) => ({ ...f, weight: e.target.value }))}
                  placeholder="75.0"
                  className="mt-1 w-full bg-slate-700 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-400 uppercase">Body Fat % (opt)</label>
                <input
                  type="number"
                  step="0.1"
                  min={0}
                  max={100}
                  value={form.body_fat}
                  onChange={(e) => setForm((f) => ({ ...f, body_fat: e.target.value }))}
                  placeholder="15.0"
                  className="mt-1 w-full bg-slate-700 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl py-2.5 font-semibold text-sm transition-colors"
            >
              Record Metrics
            </button>
          </form>

          {/* Chart */}
          {chartData.length > 1 && (
            <div className="bg-slate-800 rounded-2xl p-4">
              <h2 className="text-sm font-semibold text-slate-400 uppercase mb-3">Weight Trend</h2>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#94a3b8" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} />
                  <Tooltip
                    contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8 }}
                    labelStyle={{ color: "#f1f5f9" }}
                    itemStyle={{ color: "#818cf8" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="#6366f1"
                    strokeWidth={2}
                    dot={{ fill: "#6366f1", r: 3 }}
                    name="Weight (kg)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Entries list */}
          {entries.length > 0 ? (
            <div className="space-y-1">
              <h2 className="text-sm font-semibold text-slate-400 uppercase">History</h2>
              <div className="bg-slate-800 rounded-xl overflow-hidden">
                {[...entries].reverse().map((entry, i) => (
                  <div
                    key={entry.id}
                    className={`flex items-center justify-between px-3 py-2.5 text-sm ${
                      i !== entries.length - 1 ? "border-b border-slate-700" : ""
                    }`}
                  >
                    <div>
                      <span className="font-medium">{entry.weight} kg</span>
                      {entry.body_fat != null && (
                        <span className="ml-2 text-slate-400">{entry.body_fat}% BF</span>
                      )}
                      <p className="text-xs text-slate-500">
                        {new Date(entry.recorded_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="text-slate-600 hover:text-red-400 transition-colors"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-center text-slate-500 py-6">No body metrics recorded yet.</p>
          )}
        </>
      )}

      {tab === "prs" && (
        <div className="space-y-2">
          {prList.length === 0 ? (
            <p className="text-center text-slate-500 py-12">
              No personal records yet. Log some workouts first!
            </p>
          ) : (
            prList.map(([exercise, pr]) => (
              <div key={exercise} className="bg-slate-800 rounded-xl px-4 py-3 flex justify-between items-center">
                <div>
                  <p className="font-medium">{exercise}</p>
                  <p className="text-xs text-slate-500">
                    {new Date(pr.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-indigo-400 font-bold">{pr.weight} kg</p>
                  <p className="text-xs text-yellow-500">PR</p>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
