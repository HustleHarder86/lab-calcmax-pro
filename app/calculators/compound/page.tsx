"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import PremiumGate from "@/components/PremiumGate";
import ExportButton from "@/components/ExportButton";
import { getPlan, saveCalc } from "@/lib/storage";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";

export default function CompoundPage() {
  const [isPro, setIsPro] = useState(false);
  const [inputs, setInputs] = useState({ principal: 10000, rate: 7, years: 20, monthlyContrib: 200, compoundFreq: 12 });
  const [result, setResult] = useState<{ futureValue: number; totalContrib: number; totalInterest: number; chartData: {year: number; balance: number; contributions: number}[] } | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => { setIsPro(getPlan() === "pro"); }, []);

  const calculate = () => {
    const { principal, rate, years, monthlyContrib, compoundFreq } = inputs;
    const r = rate / 100 / compoundFreq;
    const data = [];
    let balance = principal;
    let totalContrib = principal;
    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) {
        balance = balance * (1 + r) + monthlyContrib * (compoundFreq === 12 ? 1 : compoundFreq / 12);
        totalContrib += monthlyContrib;
      }
      data.push({ year: y, balance: Math.round(balance), contributions: Math.round(totalContrib) });
    }
    setResult({ futureValue: balance, totalContrib, totalInterest: balance - totalContrib, chartData: data });
    setSaved(false);
  };

  const fmt = (n: number) => `$${Math.round(n).toLocaleString("en-CA")}`;
  const exportContent = result ? `
    <div class="section"><h2>Inputs</h2>
      <div class="row"><span class="label">Principal</span><span class="value">${fmt(inputs.principal)}</span></div>
      <div class="row"><span class="label">Annual Rate</span><span class="value">${inputs.rate}%</span></div>
      <div class="row"><span class="label">Years</span><span class="value">${inputs.years}</span></div>
      <div class="row"><span class="label">Monthly Contribution</span><span class="value">${fmt(inputs.monthlyContrib)}</span></div>
    </div>
    <div class="section"><h2>Results</h2>
      <div class="row"><span class="label">Future Value</span><span class="value">${fmt(result.futureValue)}</span></div>
      <div class="row"><span class="label">Total Contributed</span><span class="value">${fmt(result.totalContrib)}</span></div>
      <div class="row"><span class="label">Total Interest Earned</span><span class="value">${fmt(result.totalInterest)}</span></div>
    </div>` : "";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Compound Interest Calculator</h1>
          <p className="text-gray-500">See how your money grows over time with compound interest.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className="font-semibold text-gray-800 mb-4">Investment Details</h2>
            <div className="space-y-4">
              {[
                { key: "principal", label: "Starting Amount", prefix: "$" },
                { key: "rate", label: "Annual Interest Rate (%)", prefix: "" },
                { key: "years", label: "Investment Period (years)", prefix: "" },
                { key: "monthlyContrib", label: "Monthly Contribution", prefix: "$" },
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
                Calculate
              </button>
            </div>
          </div>

          {result && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm animate-fadeIn">
              <h2 className="font-semibold text-gray-800 mb-4">Results</h2>
              <div className="bg-emerald-50 rounded-xl p-4 mb-4 text-center">
                <p className="text-sm text-emerald-700 mb-1">Future Value</p>
                <p className="text-4xl font-bold text-emerald-600">{fmt(result.futureValue)}</p>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600 text-sm">Total Contributed</span>
                  <span className="font-semibold">{fmt(result.totalContrib)}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-600 text-sm">Interest Earned</span>
                  <span className="font-semibold text-emerald-600">{fmt(result.totalInterest)}</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <PremiumGate feature="Save & Export PDF" isPro={isPro}>
                  <div className="flex gap-3">
                    <button onClick={() => { if (!saved) { saveCalc({ type: "compound", title: "Compound Interest", inputs: inputs as unknown as Record<string, string | number>, outputs: { "Future Value": fmt(result.futureValue) } }); setSaved(true); } }}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${saved ? "bg-emerald-100 text-emerald-700" : "bg-emerald-500 text-white hover:bg-emerald-600"}`}>
                      {saved ? "✓ Saved" : "💾 Save"}
                    </button>
                    <ExportButton title="Compound Interest Calculator" content={exportContent} />
                  </div>
                </PremiumGate>
              </div>
            </div>
          )}
        </div>

        {/* Growth Chart — Pro */}
        {result && (
          <div className="mt-6 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-800">Growth Chart</h2>
              <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded-full">⭐ PRO</span>
            </div>
            <PremiumGate feature="Visualize your investment growth over time" isPro={isPro}>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={result.chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                  <defs>
                    <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorContrib" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="year" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} label={{ value: "Year", position: "insideBottom", offset: -2 }} />
                  <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v) => fmt(Number(v))} />
                  <Legend />
                  <Area type="monotone" dataKey="balance" name="Balance" stroke="#10b981" fill="url(#colorBalance)" strokeWidth={2} />
                  <Area type="monotone" dataKey="contributions" name="Contributions" stroke="#6366f1" fill="url(#colorContrib)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </PremiumGate>
          </div>
        )}
      </div>
    </div>
  );
}
