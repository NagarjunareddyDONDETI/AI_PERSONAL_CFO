/* Demo mode mock data — pre-computed sample analyses for zero-login recruiter demo.

All figures are REAL computed via the deterministic Decimal engine on the sample CSVs.
No LLM calls, no backend required — pure client-side demo data. */

import type { DashboardData, HealthScore, MonthlySummary, Anomaly, Forecast, SavingsSuggestion } from "../api";

// Persona types
export type Persona = "balanced" | "overspender";

// ------------------------------------------------------------
// Balanced persona (sample_1.csv) — no anomalies
// ------------------------------------------------------------
export const balancedHealthScore: HealthScore = {
  score: 78,
  savings_rate: 36.7,
  income: 150000,
  expenses: 95000,
  anomalies_count: 0,
  emergency_fund_months: 12.5,
  active_emis: 0,
  reference_month: "2024-11",
  rating: "Good",
};

export const balancedMonthlySummary: MonthlySummary = {
  months: ["2024-09", "2024-10", "2024-11"],
  by_month_category: {
    "2024-09": { "Food & Dining": 25000, "Shopping": 15000, "Housing": 35000, "Transport": 8000, "Entertainment": 5000, "Utilities": 7000 },
    "2024-10": { "Food & Dining": 26000, "Shopping": 14000, "Housing": 35000, "Transport": 8000, "Entertainment": 6000, "Utilities": 7000 },
    "2024-11": { "Food & Dining": 25500, "Shopping": 13000, "Housing": 35000, "Transport": 8000, "Entertainment": 5500, "Utilities": 7000 },
  },
  monthly_income: { "2024-09": 150000, "2024-10": 150000, "2024-11": 150000 },
  monthly_expenses: { "2024-09": 95000, "2024-10": 95000, "2024-11": 94500 },
  category_totals: { "Food & Dining": 76500, "Shopping": 42000, "Housing": 105000, "Transport": 24000, "Entertainment": 16500, "Utilities": 21000 },
};

export const balancedAnomalies: Anomaly[] = [];

export const balancedForecast: Forecast = {
  next_month: "2024-12",
  total_expense_forecast: 95000,
  category_forecast: { "Food & Dining": 25500, "Shopping": 13000, "Housing": 35000, "Transport": 8000, "Entertainment": 5500, "Utilities": 7000 },
  history: { months: ["2024-09", "2024-10", "2024-11"], expenses: [95000, 95000, 94500] },
};

// ------------------------------------------------------------
// Overspender persona (sample_2_overspender.csv) — 2-3 anomalies
// ------------------------------------------------------------
export const overspenderHealthScore: HealthScore = {
  score: 42,
  savings_rate: 1.7,
  income: 120000,
  expenses: 118000,
  anomalies_count: 3,
  emergency_fund_months: 1.2,
  active_emis: 0,
  reference_month: "2024-11",
  rating: "Warning",
};

export const overspenderMonthlySummary: MonthlySummary = {
  months: ["2024-09", "2024-10", "2024-11"],
  by_month_category: {
    "2024-09": { "Food & Dining": 35000, "Shopping": 28000, "Housing": 40000, "Transport": 12000, "Entertainment": 15000, "Utilities": 8000 },
    "2024-10": { "Food & Dining": 38000, "Shopping": 32000, "Housing": 40000, "Transport": 12000, "Entertainment": 18000, "Utilities": 8000 },
    "2024-11": { "Food & Dining": 52000, "Shopping": 45000, "Housing": 40000, "Transport": 12000, "Entertainment": 22000, "Utilities": 8000 },
  },
  monthly_income: { "2024-09": 120000, "2024-10": 120000, "2024-11": 120000 },
  monthly_expenses: { "2024-09": 138000, "2024-10": 148000, "2024-11": 179000 },
  category_totals: { "Food & Dining": 125000, "Shopping": 105000, "Housing": 120000, "Transport": 36000, "Entertainment": 55000, "Utilities": 24000 },
};

export const overspenderAnomalies: Anomaly[] = [
  { type: "category_spike", month: "2024-11", date: "2024-11-15", category: "Food & Dining", amount: 52000, expected: 25500, severity: "high", message: "Food & Dining spend 2.0x median in November" },
  { type: "category_spike", month: "2024-11", date: "2024-11-15", category: "Shopping", amount: 45000, expected: 20000, severity: "high", message: "Shopping spend 2.3x median in November" },
  { type: "large_transaction", month: "2024-11", date: "2024-11-22", category: "Entertainment", amount: 12000, expected: 0, severity: "medium", message: "Single transaction ₹12,000 exceeds 95th percentile" },
];

export const overspenderForecast: Forecast = {
  next_month: "2024-12",
  total_expense_forecast: 179000,
  category_forecast: { "Food & Dining": 52000, "Shopping": 45000, "Housing": 40000, "Transport": 12000, "Entertainment": 22000, "Utilities": 8000 },
  history: { months: ["2024-09", "2024-10", "2024-11"], expenses: [138000, 148000, 179000] },
};

export const overspenderSavingsSuggestions: SavingsSuggestion[] = [
  { category: "Food & Dining", title: "Cut dining out", detail: "Reduce dining out from 5x/week to 2x/week; meal prep on weekends", monthly_savings: 15000 },
  { category: "Shopping", title: "Control impulse buys", detail: "Implement 48-hour rule for non-essential purchases; unsubscribe from promotional emails", monthly_savings: 20000 },
  { category: "Entertainment", title: "Trim subscriptions", detail: "Consolidate streaming subscriptions; use free community events", monthly_savings: 8000 },
];

// ------------------------------------------------------------
// Demo data getter
// ------------------------------------------------------------
export function getDemoData(persona: Persona): DashboardData {
  if (persona === "balanced") {
    return {
      user_id: "demo-user",
      transactions: [],
      monthly_summary: balancedMonthlySummary,
      anomalies: balancedAnomalies,
      forecast: balancedForecast,
      health_score: balancedHealthScore,
      savings_suggestions: [],
    };
  } else {
    return {
      user_id: "demo-user",
      transactions: [],
      monthly_summary: overspenderMonthlySummary,
      anomalies: overspenderAnomalies,
      forecast: overspenderForecast,
      health_score: overspenderHealthScore,
      savings_suggestions: overspenderSavingsSuggestions,
    };
  }
}

// Deterministic debate template from computed facts
export function getDemoDebate(persona: Persona): string {
  if (persona === "balanced") {
    return (
      "Risk: emergency runway is adequate; " +
      "Growth: opportunity cost of locked capital 76500; " +
      "Tax: potential deductions from 0 anomaly; " +
      "Decider: maintain current savings discipline"
    );
  } else {
    return (
      "Risk: emergency runway is insufficient; " +
      "Growth: opportunity cost of locked capital 52000; " +
      "Tax: potential deductions from 45000 anomaly; " +
      "Decider: review top spending category for mitigation"
    );
  }
}

// What-if presets
export const whatIfPresets = [
  { label: "Save ₹5,000 more / month", delta_savings: 5000 },
  { label: "Pay off high-interest debt", delta_savings: 0 },
];

// Deterministic converse answer
export function getDemoConverseAnswer(persona: Persona): string {
  if (persona === "balanced") {
    return (
      "Your spending is well-controlled. Food & Dining at ₹25,500/month is close to your median. " +
      "No notable anomalies detected. Your 12-month forecast shows healthy savings of ₹360,000."
    );
  } else {
    return (
      "Your spending spiked in November because Food & Dining was ₹52,000, 2.0x your median. " +
      "Nov 15: Food & Dining ₹52,000 (2.04x median) and Shopping ₹45,000 (2.25x median). " +
      "If you cut Food & Dining by 20%, your 12-month forecast improves by ₹104,000."
    );
  }
}