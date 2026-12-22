import { Suspense } from "react";
import type { Metadata } from "next";
import { Planner } from "@/components/Planner";

export const metadata: Metadata = {
  title: "Plan the ride",
  description:
    "Pick 6 to 10 days on the Manali to Leh highway and get a day-by-day plan: distance, riding time, sleeping altitude and a map link for every stop.",
};

export default function PlannerPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-ink">
          <span className="num text-[0.65rem] tracking-[0.24em] text-ice/40">LOADING THE ROAD…</span>
        </div>
      }
    >
      <Planner />
    </Suspense>
  );
}
