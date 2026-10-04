"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const SHOW_AFTER_PX = 400;

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > SHOW_AFTER_PX);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="animate-in fade-in slide-in-from-bottom-4 flex h-11 w-11 items-center justify-center border border-border bg-background text-foreground shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-foreground hover:text-background"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
