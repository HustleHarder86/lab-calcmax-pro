"use client";
import Link from "next/link";

interface Props {
  feature: string;
  children: React.ReactNode;
  isPro: boolean;
}

export default function PremiumGate({ feature, children, isPro }: Props) {
  if (isPro) return <>{children}</>;

  return (
    <div className="relative">
      <div className="blur-sm pointer-events-none select-none opacity-60">
        {children}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 rounded-xl">
        <div className="text-center p-6">
          <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full mb-3 pulse-gold">
            ⭐ PRO FEATURE
          </div>
          <p className="text-gray-700 font-medium mb-1">{feature}</p>
          <p className="text-gray-500 text-sm mb-4">Unlock with CalcMax Pro</p>
          <Link
            href="/pricing"
            className="bg-amber-400 hover:bg-amber-500 text-amber-900 font-bold px-5 py-2 rounded-lg text-sm transition-colors inline-block"
          >
            Upgrade — $4.99/mo
          </Link>
        </div>
      </div>
    </div>
  );
}
