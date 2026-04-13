"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { generatePlan, Goal, Experience } from "@/lib/generator/generator";
import { savePlan, WorkoutPlan } from "@/lib/db";

export default function GeneratePage() {
  const router = useRouter();
  const [goal, setGoal] = useState<Goal>("muscle_gain");
  const [days, setDays] = useState(4);
  const [experience, setExperience] = useState<Experience>("beginner");
  const [preview, setPreview] = useState<WorkoutPlan | null>(null);
  const [saving, setSaving] = useState(false);

  function handleGenerate() {
    const plan = generatePlan({ goal, days_per_week: days, experience });
    setPreview(plan);
  }

  async function handleSave() {
    if (!preview) return;
    setSaving(true);
    await savePlan(preview);
    router.push("/plans");
  }

  const goalOptions: { value: Goal; label: string; desc: string }[] = [
    { value: "muscle_gain", label: "Muscle Gain", desc: "8–12 reps, hypertrophy focus" },
    { value: "strength", label: "Strength", desc: "3–6 reps, heavy compound lifts" },
    { value: "fat_loss", label: "Fat Loss", desc: "12–15 reps, higher volume" },
  ];

  const expOptions: { value: Experience; label: string }[] = [
    { value: "beginner", label: "Beginner" },
    { value: "intermediate", label: "Intermediate" },
    { value: "advanced", label: "Advanced" },
  ];

  return (
    <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Generate Plan</h1>
        <p className="text-slate-400 text-sm mt-1">Rule-based plan tailored to your goal</p>
      </div>

      {/* Goal */}
      <section className="space-y-2">
        <label className="text-sm font-semibold text-slate-300">Goal</label>
        <div className="space-y-2">
          {goalOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setGoal(opt.value)}
              className={`w-full text-left rounded-xl p-3 border transition-colors ${
                goal === opt.value
                  ? "border-indigo-500 bg-indigo-950"
                  : "border-slate-700 bg-slate-800 hover:border-slate-600"
              }`}
            >
              <p className="font-medium">{opt.label}</p>
              <p className="text-xs text-slate-400">{opt.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Days per week */}
      <section className="space-y-2">
        <label className="text-sm font-semibold text-slate-300">
          Days per Week — <span className="text-indigo-400">{days}</span>
        </label>
        <input
          type="range"
          min={2}
          max={7}
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="w-full accent-indigo-500"
        />
        <div className="flex justify-between text-xs text-slate-500">
          {[2, 3, 4, 5, 6, 7].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="space-y-2">
        <label className="text-sm font-semibold text-slate-300">Experience Level</label>
        <div className="flex gap-2">
          {expOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setExperience(opt.value)}
              className={`flex-1 py-2 rounded-xl border text-sm font-medium transition-colors ${
                experience === opt.value
                  ? "border-indigo-500 bg-indigo-950 text-indigo-300"
                  : "border-slate-700 bg-slate-800 text-slate-400 hover:border-slate-600"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      <button
        onClick={handleGenerate}
        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl py-3 font-semibold transition-colors"
      >
        ⚡ Generate Plan
      </button>

      {/* Preview */}
      {preview && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold">{preview.name}</h2>
          {preview.schedule.map((day, i) => (
            <div key={i} className="bg-slate-800 rounded-xl p-3">
              <div className="flex justify-between mb-2">
                <span className="font-semibold">{day.day}</span>
                <span className="text-indigo-300 text-sm">{day.focus}</span>
              </div>
              <ul className="space-y-1">
                {day.exercises.map((ex, j) => (
                  <li key={j} className="flex justify-between text-sm text-slate-300">
                    <span>{ex.name}</span>
                    <span className="text-slate-500">{ex.sets}×{ex.reps}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="flex gap-3">
            <button
              onClick={handleGenerate}
              className="flex-1 border border-slate-600 hover:border-slate-500 rounded-xl py-2 text-sm font-medium transition-colors"
            >
              Regenerate
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl py-2 text-sm font-semibold transition-colors"
            >
              {saving ? "Saving..." : "Save Plan"}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
