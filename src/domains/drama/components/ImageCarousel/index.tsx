"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import type { OfficialClip } from "../../utils/official-clips";
import { getOfficialClipEmbedUrl } from "../../utils/official-clips";
import type { RouteImage } from "../../utils/route-images";
import { getImageUrl } from "../../utils/image-assets";

type ImageCarouselProps = {
  images: RouteImage[];
  officialClip?: OfficialClip;
  priority?: boolean;
  variant?: "story" | "card";
  className?: string;
};

const AUTO_MS = 5500;

type CarouselSlide =
  | { kind: "clip"; clip: OfficialClip }
  | { kind: "photo"; image: RouteImage; photoIndex: number };

export function ImageCarousel({
  images,
  officialClip,
  priority = false,
  variant = "story",
  className = "",
}: ImageCarouselProps) {
  const labelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [creditsOpen, setCreditsOpen] = useState(false);
  const [clipPlaying, setClipPlaying] = useState(false);

  const slides: CarouselSlide[] = [
    ...(officialClip ? [{ kind: "clip" as const, clip: officialClip }] : []),
    ...images.map((image, photoIndex) => ({ kind: "photo" as const, image, photoIndex })),
  ];
  const count = slides.length;
  const multi = count > 1;
  const isCard = variant === "card";
  const current = slides[Math.min(index, Math.max(count - 1, 0))];
  function go(next: number) {
    if (!count) return;
    setClipPlaying(false);
    setIndex(((next % count) + count) % count);
  }

  useEffect(() => {
    if (!multi || paused || clipPlaying) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setClipPlaying(false);
      setIndex((currentIndex) => (currentIndex + 1) % count);
    }, AUTO_MS);
    return () => window.clearInterval(timer);
  }, [multi, paused, clipPlaying, count]);

  useEffect(() => {
    if (isCard || !multi) return;
    const node = rootRef.current;
    if (!node) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setPaused(true);
        setClipPlaying(false);
        setIndex((currentIndex) => (currentIndex - 1 + count) % count);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setPaused(true);
        setClipPlaying(false);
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

  const currentPhoto = current.kind === "photo" ? current.image : undefined;
  const photoCount = images.length;
  const slideLabel = current.kind === "clip"
    ? "Official clip poster"
    : multi
      ? `Photo ${current.photoIndex + 1} of ${photoCount}`
      : "Route photograph";

  return (
    <div
      ref={rootRef}
      className={`image-carousel ${isCard ? "image-carousel-card" : ""} ${className}`.trim()}
      role={isCard ? undefined : "region"}
      aria-roledescription={!isCard && multi ? "carousel" : undefined}
      aria-labelledby={isCard ? undefined : labelId}
      tabIndex={!isCard && multi ? 0 : undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => { if (!clipPlaying) setPaused(false); }}
      onFocus={isCard ? undefined : () => setPaused(true)}
      onBlur={isCard ? undefined : (event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null) && !clipPlaying) setPaused(false);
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
          {slideLabel}
        </span>
      ) : null}
      <div className={isCard ? "carousel-stage carousel-stage-fill" : "story-image carousel-stage"}>
        {slides.map((slide, slideIndex) => {
          const active = slideIndex === index;
          if (slide.kind === "clip") {
            const playing = Boolean(active && clipPlaying && !isCard);
            return (
              <div
                key={`clip-${slide.clip.videoId}`}
                className={`carousel-slide carousel-slide-clip${active ? " is-active" : ""}`}
                aria-hidden={!active}
              >
                {playing ? (
                  <iframe
                    className="clip-embed"
                    src={getOfficialClipEmbedUrl(slide.clip.videoId)}
                    title={slide.clip.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <>
                    <Image
                      src={slide.clip.thumbnailUrl}
                      alt={`Official ${slide.clip.clipType} poster for ${slide.clip.workTitle}`}
                      fill
                      sizes={sizes}
                      priority={priority && slideIndex === 0}
                      loading={slideIndex === 0 ? undefined : "lazy"}
                      style={{ objectFit: "cover" }}
                    />
                    {isCard ? (
                      <span className="clip-card-cue" aria-hidden="true">
                        <Play size={14} fill="currentColor" />
                        <span>Clip</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        className="clip-play-button"
                        aria-label={`Play official ${slide.clip.clipType} for ${slide.clip.workTitle}`}
                        onClick={() => {
                          setPaused(true);
                          setClipPlaying(true);
                        }}
                      >
                        <span className="clip-play-icon" aria-hidden="true">
                          <Play size={22} fill="currentColor" />
                        </span>
                        <span className="clip-play-label">Play official {slide.clip.clipType}</span>
                      </button>
                    )}
                  </>
                )}
              </div>
            );
          }

          return (
            <div
              key={`${slide.image.image}-${slideIndex}`}
              className={`carousel-slide${active ? " is-active" : ""}`}
              aria-hidden={!active}
            >
              <Image
                src={getImageUrl(slide.image.image)}
                alt={slide.image.imageCaption}
                style={{ objectPosition: slide.image.imagePosition }}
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
            <button type="button" className="carousel-nav prev" aria-label="Previous slide" onClick={() => { setPaused(true); go(index - 1); }}>
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" className="carousel-nav next" aria-label="Next slide" onClick={() => { setPaused(true); go(index + 1); }}>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>

      {!isCard ? (
        <>
          {current.kind === "clip" ? (
            <figcaption>
              Official {current.clip.clipType} · {current.clip.workTitle}
            </figcaption>
          ) : (
            <figcaption>{currentPhoto?.imageCaption}</figcaption>
          )}
          {multi ? (
            <div className="carousel-dots" role="tablist" aria-label="Choose slide">
              {slides.map((slide, slideIndex) => (
                <button
                  key={slideIndex}
                  type="button"
                  role="tab"
                  aria-selected={slideIndex === index}
                  aria-label={slide.kind === "clip" ? "Show official clip poster" : `Show photo ${slide.photoIndex + 1}`}
                  className={slideIndex === index ? "is-active" : undefined}
                  onClick={() => { setPaused(true); go(slideIndex); }}
                />
              ))}
            </div>
          ) : null}
          <div className="image-credit">
            {current.kind === "clip" ? (
              <p>
                {current.clip.channelName}
                {" · "}
                <a href={current.clip.watchUrl} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
                {" · "}
                <a href={current.clip.channelUrl} target="_blank" rel="noopener noreferrer">Official channel</a>
              </p>
            ) : currentPhoto ? (
              <p>
                {currentPhoto.credit} ·{" "}
                <a href={currentPhoto.imageSource} target="_blank" rel="noopener noreferrer">Image source</a>
                {currentPhoto.imageLicenseUrl ? (
                  <> · <a href={currentPhoto.imageLicenseUrl} target="_blank" rel="noopener noreferrer">{currentPhoto.imageLicense}</a> · {currentPhoto.imageChanges}</>
                ) : null}
              </p>
            ) : null}
            {multi && photoCount > 0 ? (
              <button type="button" className="credit-toggle" aria-expanded={creditsOpen} onClick={() => setCreditsOpen((open) => !open)}>
                {creditsOpen ? "Hide all credits" : `All photo credits (${photoCount})`}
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
