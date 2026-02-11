"use client";

import { useEffect, useState } from "react";

const BREAKPOINTS = { sm: 360, md: 768, lg: 1024 } as const;

function getBreakpointLabel(width: number): string {
  if (width >= BREAKPOINTS.lg) return "lg";
  if (width >= BREAKPOINTS.md) return "md";
  return "sm";
}

/**
 * Enables debug UI when ?debug=1 or NEXT_PUBLIC_DEBUG_UI=1.
 * Renders grid overlay and breakpoint badge when enabled.
 */
export function DebugGate() {
  const [debugOn, setDebugOn] = useState(false);
  const [breakpoint, setBreakpoint] = useState<string>("sm");

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("debug") === "1";
    const fromEnv = process.env.NEXT_PUBLIC_DEBUG_UI === "1";
    const on = fromUrl || fromEnv;
    if (on) {
      document.documentElement.setAttribute("data-debug-ui", "true");
      const tick = () => {
        setDebugOn(true);
        setBreakpoint(getBreakpointLabel(window.innerWidth));
      };
      const id = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(id);
    }
  }, []);

  useEffect(() => {
    if (!debugOn) return;
    const update = () => setBreakpoint(getBreakpointLabel(window.innerWidth));
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [debugOn]);

  if (!debugOn) return null;

  return (
    <>
      <div className="debug-grid-overlay" aria-hidden />
      <div className="debug-breakpoint-badge" aria-live="polite">
        {breakpoint}
      </div>
    </>
  );
}
