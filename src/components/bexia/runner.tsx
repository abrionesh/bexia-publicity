import { useEffect } from "react";
import { useBexia, useHydrated } from "@/lib/bexia/store";

export function GenerationRunner() {
  const ready = useHydrated();
  const phase = useBexia((state) => state.files.find((file) => file.id === state.activeId)?.phase);

  useEffect(() => {
    if (!ready || phase !== "generating") return;
    const timer = window.setInterval(() => {
      const state = useBexia.getState();
      const file = state.files.find((item) => item.id === state.activeId);
      if (!file || file.phase !== "generating") return;
      state.revealOne();
    }, 420);
    return () => window.clearInterval(timer);
  }, [ready, phase]);

  return null;
}
