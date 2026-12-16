/* Persistent demo-mode banner at the top of the dashboard.
   Visible whenever isDemoMode() is true.
   - "Restart Tour" re-centers the guided tour at step 1.
   - "Exit Demo" clears the demo token/localStorage and reloads /login. */

import React from "react";
import { isDemoMode, exitDemoMode, enterDemoMode } from "../lib/demo";

export const DemoBanner: React.FC = () => {
  return (
    <div
      style={{
        background: "#fff3cd",
        border: "1px solid #ffeabc",
        color: "#856404",
        padding: "0.75rem 1rem",
        marginBottom: "1rem",
        borderRadius: "0.35rem",
        fontSize: "0.875rem",
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
      }}
    >
      <span>
        👀 You are in Demo Mode - Sample data only. No real statements used.
      </span>
      <div style={{ flexGrow: 1 }} />
      <button
        onClick={() => enterDemoMode(1)}
        style={{
          marginLeft: "0.5rem",
          background: "transparent",
          border: "none",
          color: "#856404",
          fontWeight: "500",
          cursor: "pointer",
          padding: 0,
          fontSize: "0.875rem",
        }}
        title="Restart the guided tour from step 1"
      >
        Restart Tour
      </button>
      <button
        onClick={() => exitDemoMode()}
        style={{
          marginLeft: "0.5rem",
          background: "transparent",
          border: "none",
          color: "#856404",
          fontWeight: "500",
          cursor: "pointer",
          padding: 0,
          fontSize: "0.875rem",
        }}
        title="Exit demo mode and return to login"
      >
        Exit Demo
      </button>
    </div>
  );
}
export default DemoBanner;