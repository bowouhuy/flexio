"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getLogs, getPlans, WorkoutLog, WorkoutPlan } from "@/lib/db";

export default function HomePage() {
  const [plans, setPlans] = useState<WorkoutPlan[]>([]);
  const [logs, setLogs] = useState<WorkoutLog[]>([]);

  useEffect(() => {
    getPlans().then(setPlans);
    getLogs().then(setLogs);
  }, []);

  const todayLogs = logs.filter(
    (l) => new Date(l.date).toDateString() === new Date().toDateString()
  );

  const todayName = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const todayPlan = plans.flatMap((p) => p.schedule).find((d) => d.day === todayName);

  return (
    <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-indigo-400">Flexio</h1>
        <p className="text-slate-400 text-sm">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </p>
      </div>

      <section className="bg-slate-800 rounded-2xl p-4">
        <h2 className="text-lg font-semibold mb-3">Today — {todayName}</h2>
        {todayPlan ? (
          <div>
            <p className="text-indigo-300 font-medium mb-2">{todayPlan.focus}</p>
            <ul className="space-y-1">
              {todayPlan.exercises.map((ex, i) => (
                <li key={i} className="flex justify-between text-sm text-slate-300">
                  <span>{ex.name}</span>
                  <span className="text-slate-500">{ex.sets}×{ex.reps}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/log"
              className="mt-3 block text-center bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl py-2 text-sm font-medium transition-colors"
            >
              Log This Workout
            </Link>
          </div>
        ) : (
          <div className="text-slate-400 text-sm">
            <p>No workout scheduled for today.</p>
            <Link href="/plans" className="text-indigo-400 hover:underline mt-1 inline-block">
              Create or generate a plan →
            </Link>
          </div>
        )}
      </section>

      {todayLogs.length > 0 && (
        <section className="bg-slate-800 rounded-2xl p-4">
          <h2 className="text-lg font-semibold mb-2">Logged Today</h2>
          <p className="text-slate-300 text-sm">
            {todayLogs.length} set{todayLogs.length !== 1 ? "s" : ""} recorded
          </p>
        </section>
      )}

      <section className="grid grid-cols-3 gap-3">
        {[
          { label: "Plans", value: plans.length, href: "/plans" },
          { label: "Total Sets", value: logs.length, href: "/log" },
          { label: "Today", value: todayLogs.length, href: "/log" },
        ].map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-slate-800 rounded-xl p-3 text-center hover:bg-slate-700 transition-colors"
          >
            <p className="text-2xl font-bold text-indigo-400">{stat.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{stat.label}</p>
          </Link>
        ))}
      </section>

      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          <Link href="/plans/generate" className="bg-indigo-600 hover:bg-indigo-500 rounded-xl p-4 transition-colors">
            <p className="text-lg">⚡</p>
            <p className="font-semibold text-sm mt-1">Generate Plan</p>
          </Link>
          <Link href="/log" className="bg-slate-800 hover:bg-slate-700 rounded-xl p-4 transition-colors">
            <p className="text-lg">✏️</p>
            <p className="font-semibold text-sm mt-1">Log Workout</p>
          </Link>
          <Link href="/progress" className="bg-slate-800 hover:bg-slate-700 rounded-xl p-4 transition-colors">
            <p className="text-lg">📊</p>
            <p className="font-semibold text-sm mt-1">Track Progress</p>
          </Link>
          <Link href="/plans" className="bg-slate-800 hover:bg-slate-700 rounded-xl p-4 transition-colors">
            <p className="text-lg">📋</p>
            <p className="font-semibold text-sm mt-1">My Plans</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
