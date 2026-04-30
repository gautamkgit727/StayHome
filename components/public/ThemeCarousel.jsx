"use client";

import { Children, useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useEmblaCarousel from "embla-carousel-react";

export default function ThemeCarousel({
  children,
  className,
  showDots = false,
  showArrows = false,
  autoplay = true,
  autoplayDelay = 4500,
  ariaLabel,
}) {
  const slides = Children.toArray(children);
  const loopEnabled = slides.length > 3;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    loop: loopEnabled,
  });
  const [activeSlides, setActiveSlides] = useState([0]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [canScrollPrev, setCanScrollPrev] = useState(loopEnabled);
  const [canScrollNext, setCanScrollNext] = useState(slides.length > 1);

  useEffect(() => {
    if (!emblaApi) {
      return undefined;
    }

    const updateState = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
      setActiveSlides(emblaApi.slidesInView());
      setCanScrollPrev(loopEnabled || emblaApi.canScrollPrev());
      setCanScrollNext(loopEnabled || emblaApi.canScrollNext());
    };

    updateState();
    emblaApi.on("select", updateState);
    emblaApi.on("reInit", updateState);
    emblaApi.on("slidesInView", updateState);

    return () => {
      emblaApi.off("select", updateState);
      emblaApi.off("reInit", updateState);
      emblaApi.off("slidesInView", updateState);
    };
  }, [emblaApi, loopEnabled]);

  useEffect(() => {
    if (!autoplay || !emblaApi) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      if (document.hidden || isPaused) {
        return;
      }

      emblaApi.scrollNext();
    }, autoplayDelay);

    return () => {
      window.clearInterval(interval);
    };
  }, [autoplay, autoplayDelay, emblaApi, isPaused]);

  return (
    <div
      className={`${className} owl-carousel owl-loaded theme-carousel`}
      aria-label={ariaLabel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {showArrows && slides.length > 1 ? (
        <div className="theme-carousel-nav" aria-hidden="true">
          <button
            type="button"
            className="theme-carousel-arrow"
            aria-label={`Previous ${ariaLabel || "slides"}`}
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canScrollPrev}
          >
            <FiChevronLeft size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="theme-carousel-arrow"
            aria-label={`Next ${ariaLabel || "slides"}`}
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canScrollNext}
          >
            <FiChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
      ) : null}

      <div className="owl-stage-outer" ref={emblaRef}>
        <div className="owl-stage">
          {slides.map((slide, index) => (
            <div key={index} className={`owl-item ${activeSlides.includes(index) ? "active" : ""}`}>
              {slide}
            </div>
          ))}
        </div>
      </div>

      {showDots ? (
        <div className="owl-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`owl-dot ${selectedIndex === index ? "active" : ""}`}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => emblaApi?.scrollTo(index)}
            ></button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
