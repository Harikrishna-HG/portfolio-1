"use client";

import { useRef } from "react";
import Section from "@/components/Section";
import { sectionLabel, skills } from "@/lib/data";
import { useT } from "@/components/LanguageProvider";
import { useScrollReveal } from "@/lib/gsap";

/**
 * Skills as plain text lists, one row per category. Deliberately not chips:
 * forty boxes read as noise, while a line of text scans like a CV.
 */
export default function Skills() {
  const t = useT();
  const rootRef = useRef<HTMLDivElement>(null);

  useScrollReveal(rootRef, [
    {
      targets: ".skill-row",
      vars: { autoAlpha: 0, y: 24, duration: 0.5, stagger: 0.08 },
    },
  ]);

  if (skills.length === 0) return null;

  return (
    <Section id="skills" label={sectionLabel("skills")}>
      <div ref={rootRef}>
        {skills.map((group) => (
          <div className="skill-row" key={group.category.en}>
            <h3 className="skill-category">{t(group.category)}</h3>
            <ul className="skill-list">
              {group.keywords.map((keyword) => (
                <li key={keyword}>{keyword}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
