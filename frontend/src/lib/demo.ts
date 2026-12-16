/* Demo mode helpers for Recruiter Demo Mode.
– No login required.  Demo token = literal string "demo-token".
– localStorage keys: "demo_mode" = "true",  "demo_tour_step" = number string.
– All "write" routes (upload, debate, goals, etc.) are guarded by the backend
  require_real_user() dependency — the frontend merely reflects the mode.
*/

export const DEMO_TOKEN = "demo-token";
export const DEMO_MODE_KEY = "demo_mode";
export const DEMO_TOUR_STEP_KEY = "demo_tour_step";

export const isDemoMode = (): boolean => {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(DEMO_MODE_KEY) === "true";
};

export const enterDemoMode = (step?: number) => {
  localStorage.setItem(DEMO_MODE_KEY, "true");
  if (step !== undefined) {
    localStorage.setItem(DEMO_TOUR_STEP_KEY, String(step));
    // Update URL hash so sharing/linking lands on the right step
    // We use history.pushState to avoid a full page reload unless desired
    const search = new URLSearchParams(
      isDemoMode()
        ? `demo=1&tour=1`
        : ""
    );
    search.set("step", String(step));
    const newUrl = `/dashboard${search.toString() ? "?" + search.toString() : ""}`;
    // Replace history so the back button returns to the previous page, not
    // to a stale demo state.
    window.history.replaceState({}, document.title, newUrl);
  }
};

export const exitDemoMode = () => {
  localStorage.removeItem(DEMO_MODE_KEY);
  localStorage.removeItem(DEMO_TOUR_STEP_KEY);
  // Reload to the real login page — this proves the isolation.
  window.location.href = "/login";
};

export const getDemoToken = (): string => DEMO_TOKEN;

export const getTourStep = (): number | null => {
  const val = localStorage.getItem(DEMO_TOUR_STEP_KEY);
  return val ? Number(val) : null;
};

export const setTourStep = (step: number) => {
  localStorage.setItem(DEMO_TOUR_STEP_KEY, String(step));
};

// ---------- Tour step links ----------
export const tourStartLink = (): string => {
  // When demo mode is already on, just update the step.
  // When called from outside (e.g. a recruiter link), include ?demo=1&tour=1.
  if (isDemoMode()) {
    return `/dashboard?demo=1&tour=1&step=1`;
  }
  return `/dashboard?demo=1&tour=1&step=1`;
};

export const tourJumpLink = (step: number): string => {
  if (!isDemoMode()) return `/dashboard?demo=1&tour=1&step=${step}`;
  // When already in demo, just update the step in URL & storage
  enterDemoMode(step);
  return `/dashboard?demo=1&tour=1&step=${step}`;
};