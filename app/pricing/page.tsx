"use client";
import Navbar from "@/components/Navbar";
import { setPlan, getPlan } from "@/lib/storage";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const freeFeatures = [
  "✅ All 3 calculators",
  "✅ Unlimited calculations",
  "✅ Basic results",
  "❌ Save calculations",
  "❌ Export to PDF",
  "❌ Calculation history",
  "❌ Comparison mode",
  "❌ Growth charts",
  "🚫 Ads shown",
];

const proFeatures = [
  "✅ All 3 calculators",
  "✅ Unlimited calculations",
  "✅ Basic results",
  "✅ Save calculations",
  "✅ Export to PDF",
  "✅ Calculation history (last 20)",
  "✅ Comparison mode",
  "✅ Growth charts",
  "✅ Ad-free experience",
];

export default function PricingPage() {
  const [plan, setPlanState] = useState<"free" | "pro">("free");
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const router = useRouter();

  useEffect(() => { setPlanState(getPlan()); }, []);

  const activatePro = () => {
    setPlan("pro");
    setPlanState("pro");
    router.push("/calculators/mortgage");
  };

  const activateFree = () => {
    setPlan("free");
    setPlanState("free");
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Simple, Transparent Pricing</h1>
          <p className="text-gray-500 text-lg">Upgrade to Pro and unlock everything — no tricks.</p>
          <div className="inline-flex items-center gap-1 bg-gray-100 rounded-full p-1 mt-6">
            <button
              onClick={() => setBilling("monthly")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${billing === "monthly" ? "bg-white shadow text-gray-900" : "text-gray-500"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling("annual")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${billing === "annual" ? "bg-white shadow text-gray-900" : "text-gray-500"}`}
            >
              Annual <span className="text-emerald-600 font-bold">Save 33%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Free */}
          <div className={`bg-white rounded-2xl border-2 p-8 ${plan === "free" ? "border-emerald-400" : "border-gray-200"}`}>
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900">Free</h2>
              <div className="mt-2">
                <span className="text-4xl font-bold text-gray-900">$0</span>
                <span className="text-gray-500 ml-1">forever</span>
              </div>
              <p className="text-gray-500 text-sm mt-2">Basic calculations for everyone</p>
            </div>
            <ul className="space-y-3 mb-8">
              {freeFeatures.map(f => (
                <li key={f} className={`text-sm ${f.startsWith("❌") || f.startsWith("🚫") ? "text-gray-400" : "text-gray-700"}`}>{f}</li>
              ))}
            </ul>
            {plan === "free" ? (
              <button className="w-full bg-gray-100 text-gray-500 font-semibold py-3 rounded-xl cursor-default">
                Current Plan
              </button>
            ) : (
              <button onClick={activateFree} className="w-full border border-gray-200 text-gray-600 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors">
                Downgrade to Free
              </button>
            )}
          </div>

          {/* Pro */}
          <div className={`bg-white rounded-2xl border-2 p-8 relative ${plan === "pro" ? "border-amber-400" : "border-amber-300"} shadow-lg`}>
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</span>
            </div>
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-900">Pro</h2>
              <div className="mt-2">
                <span className="text-4xl font-bold text-gray-900">
                  {billing === "monthly" ? "$4.99" : "$3.33"}
                </span>
                <span className="text-gray-500 ml-1">/month</span>
              </div>
              {billing === "annual" && (
                <p className="text-emerald-600 text-sm font-medium mt-1">$39.99/year — save $19.89</p>
              )}
              <p className="text-gray-500 text-sm mt-2">Everything you need to save and share</p>
            </div>
            <ul className="space-y-3 mb-8">
              {proFeatures.map(f => (
                <li key={f} className="text-sm text-gray-700">{f}</li>
              ))}
            </ul>
            {plan === "pro" ? (
              <button className="w-full bg-amber-400 text-amber-900 font-bold py-3 rounded-xl cursor-default">
                ✓ Current Plan
              </button>
            ) : (
              <button
                onClick={activatePro}
                className="w-full bg-amber-400 hover:bg-amber-500 text-amber-900 font-bold py-3 rounded-xl transition-colors pulse-gold"
              >
                Upgrade to Pro →
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-gray-400 text-sm mt-8">
          🔒 Demo mode — no payment required. Click &quot;Upgrade to Pro&quot; to test Pro features instantly.
        </p>
      </div>
    </div>
  );
}
