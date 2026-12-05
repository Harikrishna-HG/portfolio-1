"use client";

import { useRef } from "react";
import Section from "@/components/Section";
import { languages, sectionLabel } from "@/lib/data";
import { useT } from "@/components/LanguageProvider";
import { useScrollReveal } from "@/lib/gsap";

export default function Languages() {
  const t = useT();
  const rootRef = useRef<HTMLDivElement>(null);

  useScrollReveal(rootRef, [
    {
      targets: ".lang-item",
      vars: { autoAlpha: 0, y: 26, scale: 0.97, duration: 0.55, stagger: 0.09 },
    },
  ]);

  if (languages.length === 0) return null;

  return (
    <Section id="languages" label={sectionLabel("languages")}>
      <div className="lang-list" ref={rootRef}>
        {languages.map((language) => (
          <div className="lang-item" key={language.name.en}>
            <div className="lang-name">{t(language.name)}</div>
            <div className="lang-level">{t(language.level)}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}
