"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { getPlan, setPlan } from "@/lib/storage";

export default function Navbar() {
  const [plan, setPlanState] = useState<"free" | "pro">("free");

  useEffect(() => {
    setPlanState(getPlan());
  }, []);

  const togglePlan = () => {
    const next = plan === "free" ? "pro" : "free";
    setPlan(next);
    setPlanState(next);
    window.location.reload();
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-gray-900">Calc<span className="text-emerald-500">Max</span></span>
          {plan === "pro" && (
            <span className="bg-amber-400 text-amber-900 text-xs font-bold px-2 py-0.5 rounded-full">PRO</span>
          )}
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/calculators/mortgage" className="text-sm text-gray-600 hover:text-gray-900 hidden sm:block">Mortgage</Link>
          <Link href="/calculators/compound" className="text-sm text-gray-600 hover:text-gray-900 hidden sm:block">Compound Interest</Link>
          <Link href="/calculators/freelancer" className="text-sm text-gray-600 hover:text-gray-900 hidden sm:block">Freelancer</Link>
          <Link href="/history" className="text-sm text-gray-600 hover:text-gray-900 hidden sm:block">History</Link>
          <Link href="/pricing" className="text-sm bg-emerald-500 text-white px-3 py-1.5 rounded-lg hover:bg-emerald-600 transition-colors">Pricing</Link>
          {/* Demo toggle */}
          <button
            onClick={togglePlan}
            className={`text-xs px-2 py-1 rounded border transition-colors ${
              plan === "pro"
                ? "border-amber-400 text-amber-700 bg-amber-50 hover:bg-amber-100"
                : "border-gray-300 text-gray-500 hover:bg-gray-50"
            }`}
            title="Demo toggle — switch between Free and Pro"
          >
            {plan === "pro" ? "Switch to Free" : "Demo Pro"}
          </button>
        </div>
      </div>
    </nav>
  );
}
