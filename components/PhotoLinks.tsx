"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ImageIcon } from "@/components/Icons";
import { type Photo, ui } from "@/lib/data";
import { useLang, useT } from "@/components/LanguageProvider";
import { gsap, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/gsap";

type PhotoLinksProps = {
  photos: Photo[];
  /** Extra class for the row, e.g. to place it in a parent grid. */
  className?: string;
};

/**
 * Proof photos (certificates, event pictures) as a row of text links. Each
 * link is the photo's caption and opens the image in a full-screen lightbox.
 * The images stay out of the page flow on purpose: phone photos of paper
 * certificates are useful as evidence but poor as decoration. The lightbox is
 * portalled to <body> so it is not trapped by transforms that GSAP leaves on
 * animated ancestors.
 */
export default function PhotoLinks({ photos, className }: PhotoLinksProps) {
  const [open, setOpen] = useState<Photo | null>(null);
  const lang = useLang();
  const close = useCallback(() => setOpen(null), []);

  if (photos.length === 0) return null;

  return (
    <>
      <div className={className ? `photo-links ${className}` : "photo-links"}>
        {photos.map((photo) => (
          <button
            type="button"
            className="photo-link"
            key={photo.src}
            onClick={() => setOpen(photo)}
            aria-haspopup="dialog"
          >
            <ImageIcon />
            {photo.caption[lang]}
          </button>
        ))}
      </div>

      {open ? <PhotoLightbox photo={open} onClose={close} /> : null}
    </>
  );
}

function PhotoLightbox({ photo, onClose }: { photo: Photo; onClose: () => void }) {
  const lang = useLang();
  const t = useT();
  const overlayRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const closingRef = useRef(false);

  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const overlay = overlayRef.current;
    const img = imgRef.current;
    const closeBtn = closeBtnRef.current;
    if (!overlay || !img || !closeBtn) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline()
        // `opacity`, not `autoAlpha`, on the overlay and the close button:
        // autoAlpha starts them at visibility:hidden, and a hidden element
        // cannot take focus, so the dialog would open without moving focus.
        .fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.3 })
        .fromTo(
          img,
          { autoAlpha: 0, scale: 0.88 },
          { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out" },
          0.05,
        )
        .fromTo(
          closeBtn,
          { opacity: 0, y: -8 },
          { opacity: 1, y: 0, duration: 0.3 },
          0.2,
        );
    });
    return () => ctx.revert();
  }, [photo]);

  const closeLightbox = useCallback(() => {
    if (closingRef.current) return;
    const overlay = overlayRef.current;
    if (prefersReducedMotion() || !overlay) {
      onClose();
      return;
    }
    closingRef.current = true;
    gsap.to(overlay, {
      autoAlpha: 0,
      duration: 0.25,
      ease: "power2.in",
      onComplete: onClose,
    });
  }, [onClose]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const previousFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [closeLightbox]);

  return createPortal(
    <div
      className="lightbox-overlay"
      ref={overlayRef}
      onClick={closeLightbox}
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption[lang]}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="lightbox-img"
        ref={imgRef}
        src={photo.src}
        alt={photo.caption[lang]}
        onClick={(event) => event.stopPropagation()}
      />
      <button
        type="button"
        className="lightbox-close"
        ref={closeBtnRef}
        onClick={closeLightbox}
        aria-label={t(ui.close)}
      >
        ✕
      </button>
    </div>,
    document.body,
  );
}
