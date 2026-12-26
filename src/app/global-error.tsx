"use client";

import { useEffect } from "react";

type ErrorProps = { error: unknown; retry: () => void };

const button = {
  padding: "14px 28px",
  border: 0,
  borderRadius: 99,
  background: "#1b2e21",
  color: "#fff",
  font: "700 15px sans-serif",
  cursor: "pointer",
};

/** Last resort, when even the frame around the pages broke. The site's styles may be missing here. */
export default function GlobalError({ error, retry }: ErrorProps) {
  useEffect(() => console.error(error), [error]);

  return (
    <html lang="en">
      <body
        style={{
          display: "grid",
          minHeight: "100vh",
          margin: 0,
          placeContent: "center",
          justifyItems: "center",
          padding: 20,
          background: "#f5f0e6",
          color: "#2b1e17",
          fontFamily: "sans-serif",
          textAlign: "center",
        }}
      >
        <title>Dear Pahad</title>
        <h1 style={{ font: "600 34px Georgia, serif" }}>
          This page did not load
        </h1>
        <p>Something went wrong on our side. Please try again.</p>
        <button type="button" onClick={() => retry()} style={button}>
          Try again
        </button>
      </body>
    </html>
  );
}
