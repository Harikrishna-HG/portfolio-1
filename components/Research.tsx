"use client";

import { useRef } from "react";
import Section from "@/components/Section";
import { researchInterests, sectionLabel } from "@/lib/data";
import { useT } from "@/components/LanguageProvider";
import { useScrollReveal } from "@/lib/gsap";

export default function Research() {
  const t = useT();
  const rootRef = useRef<HTMLDivElement>(null);

  useScrollReveal(rootRef, [
    {
      targets: ".research-item",
      vars: { autoAlpha: 0, y: 30, duration: 0.6, stagger: 0.1 },
    },
  ]);

  if (researchInterests.interests.length === 0) return null;

  return (
    <Section id="research" label={sectionLabel("research")}>
      <div ref={rootRef}>
        <p className="section-intro">{t(researchInterests.intro)}</p>
        <p className="section-note">{t(researchInterests.note)}</p>

        <ul className="research-list">
          {researchInterests.interests.map((interest) => (
            <li className="research-item" key={interest.title.en}>
              <h3 className="research-title">{t(interest.title)}</h3>
              <p className="research-desc">{t(interest.description)}</p>
              {interest.topics && interest.topics.length > 0 ? (
                <div className="research-topics">
                  {interest.topics.map((topic) => (
                    <span className="tag" key={topic}>
                      {topic}
                    </span>
                  ))}
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
