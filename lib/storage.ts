export interface CalcResult {
  id: string;
  type: string;
  title: string;
  inputs: Record<string, string | number>;
  outputs: Record<string, string | number>;
  timestamp: number;
  shareUrl?: string;
}

const HISTORY_KEY = "calcmax_history";
const PLAN_KEY = "calcmax_plan";

export function getPlan(): "free" | "pro" {
  if (typeof window === "undefined") return "free";
  return (localStorage.getItem(PLAN_KEY) as "free" | "pro") || "free";
}

export function setPlan(plan: "free" | "pro") {
  localStorage.setItem(PLAN_KEY, plan);
}

export function getHistory(): CalcResult[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveCalc(result: Omit<CalcResult, "id" | "timestamp">): CalcResult {
  const history = getHistory();
  const newResult: CalcResult = {
    ...result,
    id: Math.random().toString(36).slice(2),
    timestamp: Date.now(),
  };
  const updated = [newResult, ...history].slice(0, 20);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  return newResult;
}

export function clearHistory() {
  localStorage.removeItem(HISTORY_KEY);
}
