"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function getAnimationClass(element) {
  const effect = element.dataset.animateEffect;

  if (effect === "fadeIn") {
    return "fadeIn";
  }

  if (effect === "fadeInLeft") {
    return "fadeInLeft";
  }

  if (effect === "fadeInRight") {
    return "fadeInRight";
  }

  return "fadeInUp";
}

export default function ThemeRuntime({ showLoader = false }) {
  const pathname = usePathname();

  useEffect(() => {
    const setViewportHeight = () => {
      document.documentElement.style.setProperty("--vh", `${window.innerHeight * 0.01}px`);
    };

    setViewportHeight();
    window.addEventListener("resize", setViewportHeight);

    return () => {
      window.removeEventListener("resize", setViewportHeight);
    };
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(".ftco-animate"));

    if (!elements.length) {
      return undefined;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => {
        element.classList.add(getAnimationClass(element), "ftco-animated");
      });

      return undefined;
    }

    let visibleCount = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || entry.target.classList.contains("ftco-animated")) {
            return;
          }

          const element = entry.target;
          const animationClass = getAnimationClass(element);
          const delay = visibleCount * 50;
          visibleCount += 1;

          window.setTimeout(() => {
            element.classList.add(animationClass, "ftco-animated");
          }, delay);

          observer.unobserve(element);
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -5% 0px",
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    if (!showLoader) {
      return undefined;
    }

    const loader = document.getElementById("ftco-loader");

    if (!loader) {
      return undefined;
    }

    loader.classList.add("show");

    const timeout = window.setTimeout(() => {
      loader.classList.remove("show");
    }, 120);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [pathname, showLoader]);

  if (!showLoader) {
    return null;
  }

  return (
    <div id="ftco-loader" className="fullscreen" aria-hidden="true">
      <svg className="circular" width="48px" height="48px">
        <circle className="path-bg" cx="24" cy="24" r="22" fill="none" strokeWidth="4" stroke="#eeeeee" />
        <circle
          className="path"
          cx="24"
          cy="24"
          r="22"
          fill="none"
          strokeWidth="4"
          strokeMiterlimit="10"
          stroke="#F96D00"
        />
      </svg>
    </div>
  );
}

