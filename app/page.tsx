import Link from "next/link";
import Navbar from "@/components/Navbar";

const calculators = [
  {
    href: "/calculators/mortgage",
    icon: "🏠",
    title: "Mortgage Affordability",
    desc: "Find out how much home you can afford based on income and debts.",
    tags: ["GDS/TDS ratios", "Max home price", "Monthly payment"],
  },
  {
    href: "/calculators/compound",
    icon: "📈",
    title: "Compound Interest",
    desc: "See how your investments grow over time with contributions.",
    tags: ["Growth charts", "Future value", "Interest earned"],
  },
  {
    href: "/calculators/freelancer",
    icon: "💼",
    title: "Freelancer Hourly Rate",
    desc: "Calculate the minimum rate to hit your income goals.",
    tags: ["Tax-adjusted", "Expense included", "Scenarios"],
  },
];

const proFeatures = [
  { icon: "💾", title: "Save Calculations", desc: "Keep results for later reference" },
  { icon: "📄", title: "Export to PDF", desc: "Professional PDF reports instantly" },
  { icon: "📋", title: "History", desc: "Access your last 20 calculations" },
  { icon: "⚖️", title: "Comparison Mode", desc: "Side-by-side scenario analysis" },
  { icon: "🚫", title: "No Ads", desc: "Clean, focused experience" },
  { icon: "📊", title: "Growth Charts", desc: "Visualize investment data" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-16 text-center">
          <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 text-sm font-medium px-4 py-2 rounded-full mb-6">
            ⭐ Now with Pro features — Save, Export, Compare
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Smarter Financial Calculators
          </h1>
          <p className="text-xl text-gray-500 mb-8 max-w-2xl mx-auto">
            Free to use. Pro to save, export, and compare. Make better financial decisions with tools built to last.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/calculators/mortgage" className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl transition-colors">
              Try Free →
            </Link>
            <Link href="/pricing" className="bg-amber-400 hover:bg-amber-500 text-amber-900 font-bold px-6 py-3 rounded-xl transition-colors">
              See Pro Plans
            </Link>
          </div>
        </div>
      </div>

      {/* Calculators */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Calculators</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {calculators.map(c => (
            <Link key={c.href} href={c.href} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all group">
              <div className="text-3xl mb-3">{c.icon}</div>
              <h3 className="font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">{c.title}</h3>
              <p className="text-gray-500 text-sm mb-4">{c.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {c.tags.map(t => (
                  <span key={t} className="bg-emerald-50 text-emerald-700 text-xs px-2 py-1 rounded-full">{t}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Pro features */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-y border-amber-200">
        <div className="max-w-5xl mx-auto px-4 py-12">
          <div className="text-center mb-8">
            <span className="bg-amber-400 text-amber-900 text-sm font-bold px-3 py-1 rounded-full">PRO FEATURES</span>
            <h2 className="text-2xl font-bold text-gray-900 mt-3 mb-2">Do more with CalcMax Pro</h2>
            <p className="text-gray-500">$4.99/month or $39.99/year — less than a coffee</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {proFeatures.map(f => (
              <div key={f.title} className="bg-white rounded-xl p-4 border border-amber-100">
                <span className="text-2xl">{f.icon}</span>
                <h3 className="font-semibold text-gray-800 mt-2 mb-1">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/pricing" className="bg-amber-400 hover:bg-amber-500 text-amber-900 font-bold px-8 py-3 rounded-xl transition-colors inline-block">
              View Pricing →
            </Link>
          </div>
        </div>
      </div>

      <footer className="text-center py-8 text-gray-400 text-sm">
        <p>CalcMax Pro — Demo by <a href="https://calculatorsmax.com" className="text-emerald-500 hover:underline">calculatorsmax.com</a></p>
      </footer>
    </div>
  );
}
