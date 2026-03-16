"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import PremiumGate from "@/components/PremiumGate";
import ExportButton from "@/components/ExportButton";
import { getPlan, saveCalc } from "@/lib/storage";

export default function FreelancerPage() {
  const [isPro, setIsPro] = useState(false);
  const [inputs, setInputs] = useState({
    desiredSalary: 80000,
    hoursPerWeek: 40,
    billablePercent: 70,
    vacationWeeks: 3,
    annualExpenses: 15000,
    taxRate: 30,
  });
  const [result, setResult] = useState<{
    hourlyRate: number;
    billableHours: number;
    grossNeeded: number;
    effectiveMonthly: number;
  } | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => { setIsPro(getPlan() === "pro"); }, []);

  const calculate = () => {
    const workWeeks = 52 - inputs.vacationWeeks;
    const totalHours = workWeeks * inputs.hoursPerWeek;
    const billableHours = totalHours * (inputs.billablePercent / 100);
    const grossNeeded = (inputs.desiredSalary + inputs.annualExpenses) / (1 - inputs.taxRate / 100);
    const hourlyRate = grossNeeded / billableHours;
    setResult({ hourlyRate, billableHours, grossNeeded, effectiveMonthly: inputs.desiredSalary / 12 });
    setSaved(false);
  };

  const fmt = (n: number) => `$${Math.round(n).toLocaleString("en-CA")}`;
  const exportContent = result ? `
    <div class="section"><h2>Inputs</h2>
      <div class="row"><span class="label">Desired Salary</span><span class="value">${fmt(inputs.desiredSalary)}/yr</span></div>
      <div class="row"><span class="label">Hours/Week</span><span class="value">${inputs.hoursPerWeek}</span></div>
      <div class="row"><span class="label">Billable %</span><span class="value">${inputs.billablePercent}%</span></div>
      <div class="row"><span class="label">Vacation Weeks</span><span class="value">${inputs.vacationWeeks}</span></div>
      <div class="row"><span class="label">Annual Expenses</span><span class="value">${fmt(inputs.annualExpenses)}</span></div>
      <div class="row"><span class="label">Tax Rate</span><span class="value">${inputs.taxRate}%</span></div>
    </div>
    <div class="section"><h2>Results</h2>
      <div class="row"><span class="label">Minimum Hourly Rate</span><span class="value">${fmt(result.hourlyRate)}/hr</span></div>
      <div class="row"><span class="label">Billable Hours/Year</span><span class="value">${Math.round(result.billableHours)}</span></div>
      <div class="row"><span class="label">Gross Revenue Needed</span><span class="value">${fmt(result.grossNeeded)}</span></div>
      <div class="row"><span class="label">Effective Monthly Take-home</span><span class="value">${fmt(result.effectiveMonthly)}</span></div>
    </div>` : "";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Freelancer Hourly Rate Calculator</h1>
          <p className="text-gray-500">Find the minimum hourly rate to hit your income goals after tax and expenses.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className="font-semibold text-gray-800 mb-4">Your Numbers</h2>
            <div className="space-y-4">
              {[
                { key: "desiredSalary", label: "Desired Annual Take-home Salary", prefix: "$" },
                { key: "hoursPerWeek", label: "Hours Available Per Week", prefix: "" },
                { key: "billablePercent", label: "Billable % (non-billable: admin, marketing)", prefix: "" },
                { key: "vacationWeeks", label: "Vacation Weeks Per Year", prefix: "" },
                { key: "annualExpenses", label: "Annual Business Expenses", prefix: "$" },
                { key: "taxRate", label: "Estimated Tax Rate (%)", prefix: "" },
              ].map(({ key, label, prefix }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                  <div className="relative">
                    {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{prefix}</span>}
                    <input
                      type="number"
                      value={inputs[key as keyof typeof inputs]}
                      onChange={e => setInputs(p => ({ ...p, [key]: parseFloat(e.target.value) || 0 }))}
                      className={`w-full border border-gray-200 rounded-lg py-2.5 ${prefix ? "pl-7" : "pl-3"} pr-3 focus:outline-none focus:ring-2 focus:ring-emerald-400`}
                    />
                  </div>
                </div>
              ))}
              <button onClick={calculate} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl transition-colors">
                Calculate My Rate
              </button>
            </div>
          </div>

          {result && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h2 className="font-semibold text-gray-800 mb-4">Your Minimum Rate</h2>
                <div className="bg-emerald-50 rounded-xl p-4 mb-4 text-center">
                  <p className="text-sm text-emerald-700 mb-1">Hourly Rate Needed</p>
                  <p className="text-5xl font-bold text-emerald-600">{fmt(result.hourlyRate)}<span className="text-xl font-medium text-emerald-500">/hr</span></p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600 text-sm">Billable Hours/Year</span>
                    <span className="font-semibold">{Math.round(result.billableHours).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600 text-sm">Gross Revenue Needed</span>
                    <span className="font-semibold">{fmt(result.grossNeeded)}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600 text-sm">Monthly Take-home</span>
                    <span className="font-semibold text-emerald-600">{fmt(result.effectiveMonthly)}/mo</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <PremiumGate feature="Save & Export PDF" isPro={isPro}>
                    <div className="flex gap-3">
                      <button onClick={() => { if (!saved) { saveCalc({ type: "freelancer", title: "Freelancer Rate", inputs: inputs as unknown as Record<string, string | number>, outputs: { "Hourly Rate": `${fmt(result.hourlyRate)}/hr` } }); setSaved(true); } }}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${saved ? "bg-emerald-100 text-emerald-700" : "bg-emerald-500 text-white hover:bg-emerald-600"}`}>
                        {saved ? "✓ Saved" : "💾 Save"}
                      </button>
                      <ExportButton title="Freelancer Hourly Rate Calculator" content={exportContent} />
                    </div>
                  </PremiumGate>
                </div>
              </div>

              {/* Rate benchmarks — Pro */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-gray-800">Rate Scenarios</h2>
                  <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded-full">⭐ PRO</span>
                </div>
                <PremiumGate feature="See how different salaries change your rate" isPro={isPro}>
                  <div className="space-y-2">
                    {[60000, 80000, 100000, 120000].map(salary => {
                      const workWeeks = 52 - inputs.vacationWeeks;
                      const billable = workWeeks * inputs.hoursPerWeek * (inputs.billablePercent / 100);
                      const gross = (salary + inputs.annualExpenses) / (1 - inputs.taxRate / 100);
                      const rate = gross / billable;
                      return (
                        <div key={salary} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                          <span className="text-sm text-gray-600">{fmt(salary)}/yr take-home</span>
                          <span className={`font-bold text-sm ${salary === inputs.desiredSalary ? "text-emerald-600 text-base" : "text-gray-700"}`}>
                            {fmt(rate)}/hr {salary === inputs.desiredSalary && "← you"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </PremiumGate>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
