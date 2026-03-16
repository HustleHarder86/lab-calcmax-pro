"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import PremiumGate from "@/components/PremiumGate";
import { getPlan, getHistory, clearHistory, CalcResult } from "@/lib/storage";
import Link from "next/link";

const icons: Record<string, string> = {
  mortgage: "🏠",
  compound: "📈",
  freelancer: "💼",
};

export default function HistoryPage() {
  const [isPro, setIsPro] = useState(false);
  const [history, setHistory] = useState<CalcResult[]>([]);

  useEffect(() => {
    setIsPro(getPlan() === "pro");
    setHistory(getHistory());
  }, []);

  const handleClear = () => {
    clearHistory();
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Calculation History</h1>
            <p className="text-gray-500 mt-1">Your last 20 calculations</p>
          </div>
          {history.length > 0 && (
            <button onClick={handleClear} className="text-sm text-red-500 hover:text-red-700">
              Clear All
            </button>
          )}
        </div>

        <PremiumGate feature="View your calculation history (last 20)" isPro={isPro}>
          {history.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
              <p className="text-4xl mb-3">📋</p>
              <p className="text-gray-500 mb-4">No saved calculations yet.</p>
              <div className="flex gap-3 justify-center flex-wrap">
                {["mortgage", "compound", "freelancer"].map(c => (
                  <Link key={c} href={`/calculators/${c}`} className="bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-emerald-600 transition-colors capitalize">
                    {c === "compound" ? "Compound Interest" : c === "freelancer" ? "Freelancer Rate" : "Mortgage"}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map(item => (
                <div key={item.id} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{icons[item.type] || "🧮"}</span>
                      <div>
                        <p className="font-semibold text-gray-800">{item.title}</p>
                        <p className="text-xs text-gray-400">{new Date(item.timestamp).toLocaleString()}</p>
                      </div>
                    </div>
                    <Link
                      href={`/calculators/${item.type}`}
                      className="text-xs text-emerald-600 hover:text-emerald-700 font-medium"
                    >
                      Recalculate →
                    </Link>
                  </div>
                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {Object.entries(item.outputs).map(([k, v]) => (
                      <div key={k} className="bg-gray-50 rounded-lg p-2">
                        <p className="text-xs text-gray-500">{k}</p>
                        <p className="font-semibold text-sm text-gray-800">{v}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </PremiumGate>
      </div>
    </div>
  );
}
