"use client";

import { useRef } from "react";
import Section from "@/components/Section";
import PhotoLinks from "@/components/PhotoLinks";
import { activities, experience, sectionLabel, type ActivityItem } from "@/lib/data";
import { useLang, useT } from "@/components/LanguageProvider";
import { useScrollReveal } from "@/lib/gsap";

const timelines: Record<"experience" | "activities", ActivityItem[]> = {
  experience,
  activities,
};

/**
 * A dated list of roles, used for both "Experience" (jobs) and "Activities"
 * (conferences, workshops, community). Entries can carry highlights, a link,
 * and proof photos, shown as text links that open in a lightbox.
 */
export default function Timeline({ id }: { id: keyof typeof timelines }) {
  const lang = useLang();
  const t = useT();
  const rootRef = useRef<HTMLDivElement>(null);
  const items = timelines[id];

  useScrollReveal(rootRef, [
    {
      targets: ".activity-item",
      vars: { autoAlpha: 0, y: 36, duration: 0.65, stagger: 0.12 },
    },
  ]);

  if (items.length === 0) return null;

  return (
    <Section id={id} label={sectionLabel(id)}>
      <div ref={rootRef}>
        {items.map((item) => (
          <div className="activity-item" key={`${item.name.en}-${item.date.en}`}>
            <div>
              <h3 className="activity-name">
                {t(item.name)}
                {item.link ? (
                  <a
                    className="activity-project-link"
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t(item.link.label)}
                  </a>
                ) : null}
              </h3>
              {item.role ? <div className="activity-role">{t(item.role)}</div> : null}
              {item.location ? (
                <div className="activity-location">{t(item.location)}</div>
              ) : null}
            </div>

            <div className="activity-date">{t(item.date)}</div>

            {item.highlights && item.highlights[lang].length > 0 ? (
              <ul className="activity-highlights">
                {item.highlights[lang].map((highlight, index) => (
                  <li key={index}>{highlight}</li>
                ))}
              </ul>
            ) : null}

            {item.photos && item.photos.length > 0 ? (
              <PhotoLinks photos={item.photos} className="activity-photos" />
            ) : null}
          </div>
        ))}
      </div>
    </Section>
  );
}
