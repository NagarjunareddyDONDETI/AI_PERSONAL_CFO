/* Guided recruiter tour for the Demo Mode.
   6 steps matching the spec:
   1. Dashboard / Health Score
   2. Spending Categories
   3. Anomaly Alerts
   4. Ask AI (pre-filled question)
   5. What-If Simulation (pre-filled preset)
   6. (complete)
   Tour state is stored in sessionStorage.demo_tour_step and URL hash.
   URL param ?demo=1&tour=1&step=N takes priority; on load we resume
   from sessionStorage, otherwise step 1.
   Exit clears sessionStorage and the demo token. */

import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getTourStep, setTourStep, tourStartLink, tourJumpLink, isDemoMode, exitDemoMode } from "../lib/demo";

interface TourStep {
  step: number;
  title: string;
  description: string;
  cta: "next" | "skip";
  onNext?: () => void;
  onSkip?: () => void;
  special?: "askAI" | "whatIf";
  askQuestion?: string;
  whatIfPreset?: string;
}

const steps: TourStep[] = [
  {
    step: 1,
    title: "Dashboard & Health Score",
    description:
      "You're looking at the CFO dashboard in Demo Mode. All figures come from a pre-loaded sample CSV via the deterministic Decimal engine — zero LLM cost.",
    cta: "next",
  },
  {
    step: 2,
    title: "Spending Categories",
    description:
      "See how spending is broken down by category (Food, Shopping, Housing, etc.). The totals are real computed data from the sample statement.",
    cta: "next",
  },
  {
    step: 3,
    title: "Anomaly Alerts",
    description:
      "Identify unusual spending patterns. The sample data (Overspender) triggers 2-3 anomalies via the existing IQR detector. Each anomaly includes date, amount, and a reason.",
    cta: "next",
    special: "askAI",
    askQuestion: "Why did my spending spike in November?",
  },
  {
    step: 4,
    title: "Ask AI",
    description:
      "The AI answers using only the computed payload — no real LLM call. "
    + 'The frontend shows a small label: "Demo answer from sample data - no LLM call."',
    cta: "next",
    special: "askAI",
    askQuestion: "Why did my spending spike in November?",
  },
  {
    step: 5,
    title: "What-If Simulation",
    description:
      "Change the savings delta and see the forecast adjust. In demo mode the engine re-runs on the sample data with a simple adjustment — no DB write, the result stays in localStorage only.",
    cta: "next",
    special: "whatIf",
    whatIfPreset: "What if I save ₹5,000 more per month?",
  },
  {
    step: 6,
    title: "Tour Complete",
    description:
      "You've seen the key dashboards. Click 'Exit Demo' at the top banner to return to the login screen.",
    cta: "skip",
  },
];

export const RecruiterTour: React.FC = () => {
  const { step: urlStep } = useLocation();
  const navigate = useNavigate();
  const [step, setStep] = useState(() => {
    // URL param wins, then sessionStorage, then step 1
    const fromURL = urlStep ? Number(urlStep.replace("step=", "")) : null;
    const fromStorage = getTourStep();
    return fromURL || fromStorage || 1;
  });

  const handleNext = () => {
    const next = step + 1;
    if (next <= steps.length) {
      setTourStep(next);
      // Update URL without full reload: remember in sessionStorage and push
      // a hash-free URL that the demo mode handler will pick up.
      const newUrl = `/dashboard?demo=1&tour=1&step=${next}`;
      navigate(newUrl, { replace: true });
    }
  };

  const handleSkip = () => {
    exitDemoMode();
    navigate("/login", { replace: true });
  };

  const currentStep = steps[step - 1];
  if (!currentStep) {
    return null;
  }

  // If we're at the last step, show complete UI with Exit Demo banner
  if (step === steps.length) {
    return null; // Banner handles the exit CTA; tour just shows completion
  }

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto", padding: "1.5rem" }}>
      <h3>{currentStep.title}</h3>
      <p>{currentStep.description}</p>

      <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "flex-end" }}>
        {currentStep.cta === "skip"
          ? (
            <button
              onClick={handleSkip}
              style={{
                marginLeft: "1rem",
                padding: "0.5rem 1rem",
                background: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "0.35rem",
                fontSize: "0.875rem",
              }}
            >
              Skip
            </button>
          )
          : null}
        <button
          onClick={handleNext}
          style={{
            marginLeft: "1rem",
            padding: "0.5rem 1rem",
            background: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "0.35rem",
            fontSize: "0.875rem",
          }}
        >
          {currentStep.cta === "skip" ? "Finish" : "Next →"}
        </button>
      </div>
    </div>
  );
};
export default RecruiterTour;