"use client";

import { useRef, type ReactNode } from "react";
import type { Bi } from "@/lib/data";
import { useT } from "@/components/LanguageProvider";
import { useScrollReveal } from "@/lib/gsap";

export default function Section({
  id,
  label,
  children,
}: {
  id: string;
  label?: Bi;
  children: ReactNode;
}) {
  const t = useT();
  const ref = useRef<HTMLElement>(null);

  // Skipped automatically when there is no label (no `.section-label` to find).
  useScrollReveal(ref, [
    {
      targets: ":scope > .section-label",
      vars: { autoAlpha: 0, y: 14, filter: "blur(6px)", duration: 0.7 },
    },
  ]);

  return (
    <section id={id} ref={ref} className="section">
      {label ? <h2 className="section-label">{t(label)}</h2> : null}
      {children}
    </section>
  );
}
