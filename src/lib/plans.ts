export type PlanId = "free" | "plus" | "pro";

export type PlanRule = {
  market: number;
  goods: boolean;
  league: boolean;
  journal: boolean;
  alerts: boolean;
  portfolio: boolean;
  deep: boolean;
  academy: number;
  analysesPerDay: number;
};

export const PLAN_RULES: Record<PlanId, PlanRule> = {
  free: { market: 4, goods: false, league: false, journal: false, alerts: false, portfolio: false, deep: false, academy: 3, analysesPerDay: 1 },
  plus: { market: 99, goods: true, league: true, journal: true, alerts: true, portfolio: false, deep: false, academy: 8, analysesPerDay: 8 },
  pro: { market: 99, goods: true, league: true, journal: true, alerts: true, portfolio: true, deep: true, academy: 99, analysesPerDay: 30 },
};

export function asPlan(value: unknown): PlanId {
  return value === "plus" || value === "pro" ? value : "free";
}

export function allows(plan: PlanId, key: keyof Omit<PlanRule, "market" | "academy" | "analysesPerDay">): boolean {
  return PLAN_RULES[plan][key];
}
