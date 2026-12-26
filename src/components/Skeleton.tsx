"use client";

import { useEffect, useRef, useState } from "react";
import { hasFailed } from "./PictureRetry";

type SkeletonProps = {
  /** For pictures without a background: a soft light instead of a filled block. */
  soft?: boolean;
};

/**
 * Holds the place of the pictures in its parent, which has to be positioned. It pulses below them
 * until they are there. If one cannot be loaded, a small mountain is shown instead of an empty space.
 * Pictures with data-decor do not count.
 */
export default function Skeleton({ soft = false }: SkeletonProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;

    const check = () => {
      const pictures = [
        ...parent.querySelectorAll<HTMLImageElement>("img:not([data-decor])"),
      ];
      if (pictures.some(hasFailed)) setState("failed");
      else if (pictures.every((picture) => picture.complete)) setState("ready");
      else setState("loading");
    };

    check();
    // These two events do not bubble, so the parent has to catch them on their way down.
    parent.addEventListener("load", check, true);
    parent.addEventListener("error", check, true);
    return () => {
      parent.removeEventListener("load", check, true);
      parent.removeEventListener("error", check, true);
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden
      data-state={state}
      data-soft={soft || undefined}
      className="skeleton"
    />
  );
}
