"use client";

import { useRef } from "react";
import Section from "@/components/Section";
import PhotoLinks from "@/components/PhotoLinks";
import { certifications, sectionLabel } from "@/lib/data";
import { useScrollReveal } from "@/lib/gsap";

/** Newest first; entries from the same year keep their order in `lib/data.ts`. */
const sortedCertifications = [...certifications].sort(
  (a, b) => Number(b.year) - Number(a.year),
);

export default function Certifications() {
  const rootRef = useRef<HTMLDivElement>(null);

  useScrollReveal(rootRef, [
    {
      targets: ".award-item",
      vars: { autoAlpha: 0, x: -24, duration: 0.55, stagger: 0.1 },
    },
  ]);

  if (sortedCertifications.length === 0) return null;

  return (
    <Section id="certifications" label={sectionLabel("certifications")}>
      <div ref={rootRef}>
        {sortedCertifications.map((item) => (
          <div className="award-item" key={item.title}>
            <div className="award-year">{item.year}</div>
            <div>
              <h3 className="award-title">{item.title}</h3>
              <div className="award-awarder">{item.awarder}</div>
              {item.photos && item.photos.length > 0 ? (
                <PhotoLinks photos={item.photos} />
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
