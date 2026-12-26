"use client";

import { useEffect } from "react";

/** Waiting times before a picture that failed is asked for again, in milliseconds. */
const pauses = [1500, 5000, 15_000];

/** The browser gave up on this picture. Lazy pictures that have not started yet do not count. */
export const hasFailed = (picture: HTMLImageElement) =>
  picture.complete && picture.currentSrc !== "" && picture.naturalWidth === 0;

/**
 * Asks again for pictures that did not load: a few times, and when the connection comes back.
 * data-broken hides them until then, because browsers draw a frame around a broken picture.
 */
export default function PictureRetry() {
  useEffect(() => {
    const tries = new WeakMap<HTMLImageElement, number>();
    const timers = new Set<ReturnType<typeof setTimeout>>();

    const load = (picture: HTMLImageElement) => {
      if (!picture.isConnected || !hasFailed(picture)) return;
      // Setting the same address again starts a new request.
      if (picture.srcset) picture.srcset = `${picture.srcset}`;
      else picture.src = `${picture.src}`;
    };
    const retry = (picture: HTMLImageElement) => {
      picture.setAttribute("data-broken", "");
      const count = tries.get(picture) ?? 0;
      if (count >= pauses.length) return;
      tries.set(picture, count + 1);
      const timer = setTimeout(() => {
        timers.delete(timer);
        load(picture);
      }, pauses[count]);
      timers.add(timer);
    };

    const onError = ({ target }: Event) => {
      if (target instanceof HTMLImageElement) retry(target);
    };
    const onLoad = ({ target }: Event) => {
      if (target instanceof HTMLImageElement)
        target.removeAttribute("data-broken");
    };
    const onOnline = () => [...document.images].forEach(load);

    // Some may have failed before this code was there.
    [...document.images].filter(hasFailed).forEach(retry);
    document.addEventListener("error", onError, true);
    document.addEventListener("load", onLoad, true);
    window.addEventListener("online", onOnline);
    return () => {
      timers.forEach(clearTimeout);
      document.removeEventListener("error", onError, true);
      document.removeEventListener("load", onLoad, true);
      window.removeEventListener("online", onOnline);
    };
  }, []);

  return null;
}
