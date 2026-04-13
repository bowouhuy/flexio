"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getPlans, deletePlan, WorkoutPlan } from "@/lib/db";

export default function PlansPage() {
  const [plans, setPlans] = useState<WorkoutPlan[]>([]);

  useEffect(() => {
    getPlans().then(setPlans);
  }, []);

  async function handleDelete(id: string) {
    await deletePlan(id);
    setPlans((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Workout Plans</h1>
        <Link
          href="/plans/generate"
          className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-3 py-1.5 text-sm font-medium transition-colors"
        >
          + Generate
        </Link>
      </div>

      {plans.length === 0 ? (
        <div className="text-center py-12 text-slate-400">
          <p className="text-4xl mb-3">📋</p>
          <p className="font-medium">No plans yet</p>
          <p className="text-sm mt-1">Generate a plan or create one manually</p>
          <Link
            href="/plans/generate"
            className="mt-4 inline-block bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-5 py-2 text-sm font-medium transition-colors"
          >
            Generate My Plan
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {plans.map((plan) => (
            <div key={plan.id} className="bg-slate-800 rounded-2xl p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-semibold">{plan.name}</h2>
                  <p className="text-sm text-slate-400 mt-0.5">
                    {plan.schedule.length} day{plan.schedule.length !== 1 ? "s" : ""}/week
                    {plan.generated && (
                      <span className="ml-2 text-xs bg-indigo-900 text-indigo-300 px-1.5 py-0.5 rounded-full">
                        Generated
                      </span>
                    )}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(plan.id)}
                  className="text-slate-500 hover:text-red-400 transition-colors text-sm"
                >
                  Delete
                </button>
              </div>
              <div className="mt-3 space-y-1">
                {plan.schedule.map((day, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-slate-300 font-medium w-24">{day.day}</span>
                    <span className="text-slate-400 flex-1">{day.focus}</span>
                    <span className="text-slate-500">{day.exercises.length} exercises</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
