"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import PremiumGate from "@/components/PremiumGate";
import ExportButton from "@/components/ExportButton";
import { getPlan, saveCalc } from "@/lib/storage";
import Link from "next/link";

export default function MortgagePage() {
  const [isPro, setIsPro] = useState(false);
  const [inputs, setInputs] = useState({
    grossIncome: 120000,
    monthlyDebts: 500,
    downPayment: 80000,
    rate: 5.5,
    amortization: 25,
  });
  const [result, setResult] = useState<{
    maxHomePrice: number;
    monthlyPayment: number;
    maxMortgage: number;
    gds: number;
    tds: number;
  } | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => { setIsPro(getPlan() === "pro"); }, []);

  const calculate = () => {
    const monthlyIncome = inputs.grossIncome / 12;
    const r = inputs.rate / 100 / 12;
    const n = inputs.amortization * 12;
    // GDS rule: max 39% of gross income for housing
    const maxHousingPayment = monthlyIncome * 0.39;
    // TDS rule: max 44% including all debts
    const maxTotalDebt = monthlyIncome * 0.44;
    const availableForMortgage = Math.min(maxHousingPayment, maxTotalDebt - inputs.monthlyDebts);
    // Solve for PV: PMT = PV * r * (1+r)^n / ((1+r)^n - 1)
    const factor = (Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n));
    const maxMortgage = availableForMortgage * factor;
    const maxHomePrice = maxMortgage + inputs.downPayment;
    const actualMortgage = maxMortgage;
    const monthlyPayment = actualMortgage / factor;
    setResult({
      maxHomePrice,
      monthlyPayment,
      maxMortgage,
      gds: (maxHousingPayment / monthlyIncome) * 100,
      tds: ((maxHousingPayment + inputs.monthlyDebts) / monthlyIncome) * 100,
    });
    setSaved(false);
  };

  const handleSave = () => {
    if (!result) return;
    saveCalc({
      type: "mortgage",
      title: "Mortgage Affordability",
      inputs: inputs as unknown as Record<string, string | number>,
      outputs: {
        "Max Home Price": `$${result.maxHomePrice.toLocaleString("en-CA", { maximumFractionDigits: 0 })}`,
        "Monthly Payment": `$${result.monthlyPayment.toLocaleString("en-CA", { maximumFractionDigits: 0 })}`,
        "Max Mortgage": `$${result.maxMortgage.toLocaleString("en-CA", { maximumFractionDigits: 0 })}`,
      },
    });
    setSaved(true);
  };

  const fmt = (n: number) => `$${n.toLocaleString("en-CA", { maximumFractionDigits: 0 })}`;

  const exportContent = result ? `
    <div class="section">
      <h2>Inputs</h2>
      <div class="row"><span class="label">Gross Annual Income</span><span class="value">${fmt(inputs.grossIncome)}</span></div>
      <div class="row"><span class="label">Monthly Debts</span><span class="value">${fmt(inputs.monthlyDebts)}</span></div>
      <div class="row"><span class="label">Down Payment</span><span class="value">${fmt(inputs.downPayment)}</span></div>
      <div class="row"><span class="label">Interest Rate</span><span class="value">${inputs.rate}%</span></div>
      <div class="row"><span class="label">Amortization</span><span class="value">${inputs.amortization} years</span></div>
    </div>
    <div class="section">
      <h2>Results</h2>
      <div class="row"><span class="label">Maximum Home Price</span><span class="value">${fmt(result.maxHomePrice)}</span></div>
      <div class="row"><span class="label">Maximum Mortgage</span><span class="value">${fmt(result.maxMortgage)}</span></div>
      <div class="row"><span class="label">Estimated Monthly Payment</span><span class="value">${fmt(result.monthlyPayment)}/mo</span></div>
      <div class="row"><span class="label">GDS Ratio</span><span class="value">${result.gds.toFixed(1)}%</span></div>
      <div class="row"><span class="label">TDS Ratio</span><span class="value">${result.tds.toFixed(1)}%</span></div>
    </div>
  ` : "";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Mortgage Affordability Calculator</h1>
          <p className="text-gray-500">Find out how much home you can afford based on your income and debts.</p>
        </div>

        <div className={`grid gap-6 ${isPro ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`}>
          {/* Inputs */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className="font-semibold text-gray-800 mb-4">Your Details</h2>
            <div className="space-y-4">
              {[
                { key: "grossIncome", label: "Gross Annual Income", prefix: "$", type: "number" },
                { key: "monthlyDebts", label: "Monthly Debt Payments (car, student loans)", prefix: "$", type: "number" },
                { key: "downPayment", label: "Down Payment", prefix: "$", type: "number" },
                { key: "rate", label: "Interest Rate (%)", prefix: "", type: "number" },
                { key: "amortization", label: "Amortization (years)", prefix: "", type: "number" },
              ].map(({ key, label, prefix }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                  <div className="relative">
                    {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{prefix}</span>}
                    <input
                      type="number"
                      value={inputs[key as keyof typeof inputs]}
                      onChange={(e) => setInputs(p => ({ ...p, [key]: parseFloat(e.target.value) || 0 }))}
                      className={`w-full border border-gray-200 rounded-lg py-2.5 ${prefix ? "pl-7" : "pl-3"} pr-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-400`}
                    />
                  </div>
                </div>
              ))}
              <button
                onClick={calculate}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl transition-colors mt-2"
              >
                Calculate
              </button>
            </div>
          </div>

          {/* Results */}
          {result && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm animate-fadeIn">
              <h2 className="font-semibold text-gray-800 mb-4">Results</h2>
              <div className="bg-emerald-50 rounded-xl p-4 mb-4 text-center">
                <p className="text-sm text-emerald-700 mb-1">Maximum Home Price</p>
                <p className="text-4xl font-bold text-emerald-600">{fmt(result.maxHomePrice)}</p>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600 text-sm">Max Mortgage</span>
                  <span className="font-semibold">{fmt(result.maxMortgage)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600 text-sm">Est. Monthly Payment</span>
                  <span className="font-semibold">{fmt(result.monthlyPayment)}/mo</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600 text-sm">GDS Ratio</span>
                  <span className={`font-semibold ${result.gds <= 39 ? "text-emerald-600" : "text-red-500"}`}>{result.gds.toFixed(1)}%</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-600 text-sm">TDS Ratio</span>
                  <span className={`font-semibold ${result.tds <= 44 ? "text-emerald-600" : "text-red-500"}`}>{result.tds.toFixed(1)}%</span>
                </div>
              </div>

              {/* Pro actions */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <PremiumGate feature="Save & Export PDF" isPro={isPro}>
                  <div className="flex gap-3">
                    <button
                      onClick={handleSave}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${saved ? "bg-emerald-100 text-emerald-700" : "bg-emerald-500 text-white hover:bg-emerald-600"}`}
                    >
                      {saved ? "✓ Saved" : "💾 Save"}
                    </button>
                    <ExportButton title="Mortgage Affordability Calculator" content={exportContent} />
                  </div>
                </PremiumGate>
              </div>
            </div>
          )}
        </div>

        {/* Comparison Mode */}
        {result && (
          <div className="mt-6">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-800">Comparison Mode</h2>
                <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded-full">⭐ PRO</span>
              </div>
              <PremiumGate feature="Compare two mortgage scenarios side-by-side" isPro={isPro}>
                <ComparisonMode inputs={inputs} fmt={fmt} />
              </PremiumGate>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ComparisonMode({ inputs, fmt }: { inputs: Record<string, number>, fmt: (n: number) => string }) {
  const [altRate, setAltRate] = useState(inputs.rate + 0.5);
  const calc = (rate: number, income: number, debts: number, down: number, years: number) => {
    const r = rate / 100 / 12;
    const n = years * 12;
    const monthlyIncome = income / 12;
    const maxHousingPayment = Math.min(monthlyIncome * 0.39, monthlyIncome * 0.44 - debts);
    const factor = (Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n));
    const mortgage = maxHousingPayment * factor;
    return { homePrice: mortgage + down, monthly: mortgage / factor };
  };

  const a = calc(inputs.rate, inputs.grossIncome, inputs.monthlyDebts, inputs.downPayment, inputs.amortization);
  const b = calc(altRate, inputs.grossIncome, inputs.monthlyDebts, inputs.downPayment, inputs.amortization);

  return (
    <div>
      <div className="mb-4">
        <label className="text-sm font-medium text-gray-700">Alternative Rate (%)</label>
        <input
          type="number"
          step="0.1"
          value={altRate}
          onChange={e => setAltRate(parseFloat(e.target.value) || 0)}
          className="ml-3 border border-gray-200 rounded-lg px-3 py-1.5 w-24 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: `Scenario A — ${inputs.rate}%`, data: a },
          { label: `Scenario B — ${altRate}%`, data: b },
        ].map(({ label, data }) => (
          <div key={label} className="bg-gray-50 rounded-xl p-4">
            <p className="text-sm font-semibold text-gray-700 mb-3">{label}</p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Max Price</span>
                <span className="font-bold text-emerald-600">{fmt(data.homePrice)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Monthly</span>
                <span className="font-semibold">{fmt(data.monthly)}/mo</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
