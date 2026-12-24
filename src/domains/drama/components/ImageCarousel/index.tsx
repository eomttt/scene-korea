"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { RouteImage } from "../../utils/route-images";
import { getImageUrl } from "../../utils/image-assets";

type ImageCarouselProps = {
  images: RouteImage[];
  priority?: boolean;
  variant?: "story" | "card";
  className?: string;
};

const AUTO_MS = 5500;

export function ImageCarousel({ images, priority = false, variant = "story", className = "" }: ImageCarouselProps) {
  const labelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [creditsOpen, setCreditsOpen] = useState(false);
  const count = images.length;
  const multi = count > 1;
  const isCard = variant === "card";
  const current = images[Math.min(index, Math.max(count - 1, 0))];

  function go(next: number) {
    if (!count) return;
    setIndex(((next % count) + count) % count);
  }

  useEffect(() => {
    if (!multi || paused) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((currentIndex) => (currentIndex + 1) % count);
    }, AUTO_MS);
    return () => window.clearInterval(timer);
  }, [multi, paused, count]);

  useEffect(() => {
    if (isCard || !multi) return;
    const node = rootRef.current;
    if (!node) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setPaused(true);
        setIndex((currentIndex) => (currentIndex - 1 + count) % count);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setPaused(true);
        setIndex((currentIndex) => (currentIndex + 1) % count);
      }
    };
    node.addEventListener("keydown", onKey);
    return () => node.removeEventListener("keydown", onKey);
  }, [multi, count, isCard]);

  if (!current) return null;

  const sizes = isCard
    ? "(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
    : "100vw";

  return (
    <div
      ref={rootRef}
      className={`image-carousel ${isCard ? "image-carousel-card" : ""} ${className}`.trim()}
      role={isCard ? undefined : "region"}
      aria-roledescription={!isCard && multi ? "carousel" : undefined}
      aria-labelledby={isCard ? undefined : labelId}
      tabIndex={!isCard && multi ? 0 : undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={isCard ? undefined : () => setPaused(true)}
      onBlur={isCard ? undefined : (event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
      onPointerDown={isCard ? undefined : () => setPaused(true)}
      onTouchStart={isCard ? undefined : (event) => {
        touchStartX.current = event.changedTouches[0]?.clientX ?? null;
        setPaused(true);
      }}
      onTouchEnd={isCard ? undefined : (event) => {
        const start = touchStartX.current;
        const end = event.changedTouches[0]?.clientX;
        touchStartX.current = null;
        if (start == null || end == null || !multi) return;
        const delta = end - start;
        if (Math.abs(delta) < 40) return;
        go(delta > 0 ? index - 1 : index + 1);
      }}
    >
      {!isCard ? (
        <span id={labelId} className="visually-hidden">
          {multi ? `Photo ${index + 1} of ${count}` : "Route photograph"}
        </span>
      ) : null}
      <div className={isCard ? "carousel-stage carousel-stage-fill" : "story-image carousel-stage"}>
        {images.map((image, slideIndex) => {
          const active = slideIndex === index;
          return (
            <div
              key={`${image.image}-${slideIndex}`}
              className={`carousel-slide${active ? " is-active" : ""}`}
              aria-hidden={!active}
            >
              <Image
                src={getImageUrl(image.image)}
                alt={image.imageCaption}
                style={{ objectPosition: image.imagePosition }}
                fill
                sizes={sizes}
                priority={priority && slideIndex === 0}
                loading={slideIndex === 0 ? undefined : "lazy"}
              />
            </div>
          );
        })}
        {multi && isCard ? <span className="carousel-count-badge" aria-hidden="true">{index + 1}/{count}</span> : null}
        {multi && !isCard ? (
          <>
            <button type="button" className="carousel-nav prev" aria-label="Previous photo" onClick={() => { setPaused(true); go(index - 1); }}>
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" className="carousel-nav next" aria-label="Next photo" onClick={() => { setPaused(true); go(index + 1); }}>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>

      {!isCard ? (
        <>
          <figcaption>{current.imageCaption}</figcaption>
          {multi ? (
            <div className="carousel-dots" role="tablist" aria-label="Choose photo">
              {images.map((_, slideIndex) => (
                <button
                  key={slideIndex}
                  type="button"
                  role="tab"
                  aria-selected={slideIndex === index}
                  aria-label={`Show photo ${slideIndex + 1}`}
                  className={slideIndex === index ? "is-active" : undefined}
                  onClick={() => { setPaused(true); go(slideIndex); }}
                />
              ))}
            </div>
          ) : null}
          <div className="image-credit">
            <p>
              {current.credit} ·{" "}
              <a href={current.imageSource} target="_blank" rel="noopener noreferrer">Image source</a>
              {current.imageLicenseUrl ? (
                <> · <a href={current.imageLicenseUrl} target="_blank" rel="noopener noreferrer">{current.imageLicense}</a> · {current.imageChanges}</>
              ) : null}
            </p>
            {multi ? (
              <button type="button" className="credit-toggle" aria-expanded={creditsOpen} onClick={() => setCreditsOpen((open) => !open)}>
                {creditsOpen ? "Hide all credits" : `All photo credits (${count})`}
              </button>
            ) : null}
            {creditsOpen ? (
              <ol className="credit-list">
                {images.map((image, slideIndex) => (
                  <li key={`${image.image}-credit`}>
                    <strong>{slideIndex + 1}.</strong> {image.credit} ·{" "}
                    <a href={image.imageSource} target="_blank" rel="noopener noreferrer">source</a>
                    {image.imageLicenseUrl ? <> · <a href={image.imageLicenseUrl} target="_blank" rel="noopener noreferrer">{image.imageLicense}</a></> : null}
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );
}
