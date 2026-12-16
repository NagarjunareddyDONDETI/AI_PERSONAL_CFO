/* Login page — with a prominent "Try Live Demo — No Login →" button.
   In demo mode the dashboard pre-loads sample data and all figures are
   computed via the deterministic Decimal engine (zero LLM cost).
   Real authentication is completely bypassed until the user clicks "Login". */

import { useEffect, useState } from "react";
import { enterDemoMode, exitDemoMode, isDemoMode, getDemoToken } from "../lib/demo";
import { useAuth } from "../lib/auth"; // we keep the real auth hook, but demo overrides it

export const Login: React.FC = () => {
  const [demoActive, setDemoActive] = useState(false);

  useEffect(() => {
    // If we already have a real JWT, stay on login; otherwise the demo
    // flag is set by the dashboard on mount.  We just render the CTA here.
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f8f9fa",
        padding: "1rem",
      }}
    >
      <div style={{ maxWidth: 420, textAlign: "center" }}>
        <h2 style={{ marginBottom: "1.5rem" }}>AI Personal CFO</h2>

        {/* Demo CTA */}
        <div style={{ marginBottom: "2rem" }}>
          <button
            onClick={() => {
              enterDemoMode(1);
              // The dashboard will pick up demo_mode from localStorage
              // and render the pre-loaded sample data.
            }}
            style={{
              padding: "1rem 2rem",
              fontSize: "1.1rem",
              fontWeight: "600",
              background: "#0052cc",
              color: "white",
              border: "none",
              borderRadius: "0.5rem",
              cursor: "pointer",
              width: "100%",
            }}
          >
            Try Live Demo — No Login →
          </button>
          <p style={{ marginTop: "0.5rem", fontSize: "0.85rem", color: "#666" }}>
            Explore with sample bank statement. No signup, no real data.
          </p>
        </div>

        {/* Optional: real login explanation */}
        <p style={{ marginTop: "2rem", fontSize: "0.9rem", color: "#333" }}>
          Already have an account? <a href="#" style={{ color: "#0052cc" }}>Login here</a>.
        </p>
      </div>
    </div>
  );
};
export default Login;