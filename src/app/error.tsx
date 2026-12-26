"use client";

import { useEffect } from "react";
import { mainButton } from "@/components/formStyles";
import Notice from "@/components/Notice";

type ErrorProps = { error: unknown; retry: () => void };

/** Shown instead of a page that broke. It uses as little as possible, so that it cannot break too. */
export default function PageError({ error, retry }: ErrorProps) {
  useEffect(() => console.error(error), [error]);

  return (
    <Notice
      title="This page did not load"
      text="Something went wrong on our side. Please try again."
    >
      <button type="button" onClick={() => retry()} className={mainButton}>
        Try again
      </button>
    </Notice>
  );
}
