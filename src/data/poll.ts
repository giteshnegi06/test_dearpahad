/** Without a click, key or scroll for this long, questions become rare. */
const restAfter = 10 * 60_000;

/**
 * Does `work` again and again while the page can be seen, and at once when somebody comes back to it.
 * A failure is ignored: the next round tries again. Returns a function that ends it.
 */
export function poll(work: () => Promise<unknown>, seconds: number) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let running = false;
  let ended = false;
  let lastUsed = Date.now();
  const resting = () => Date.now() - lastUsed > restAfter;

  const round = async () => {
    clearTimeout(timer);
    if (running || ended || document.hidden) return;
    running = true;
    try {
      await work();
    } catch {
      // No connection, or the API is restarting.
    }
    running = false;
    if (!ended) timer = setTimeout(round, seconds * (resting() ? 10_000 : 1000));
  };
  const used = () => {
    const wasResting = resting();
    lastUsed = Date.now();
    if (wasResting) void round();
  };
  const seen = () => {
    if (document.hidden) return clearTimeout(timer);
    lastUsed = Date.now();
    void round();
  };

  const signs = ["pointerdown", "pointermove", "keydown", "scroll"] as const;
  for (const sign of signs) addEventListener(sign, used, { passive: true });
  document.addEventListener("visibilitychange", seen);
  // The page itself comes first.
  timer = setTimeout(round, 800);
  return () => {
    ended = true;
    clearTimeout(timer);
    for (const sign of signs) removeEventListener(sign, used);
    document.removeEventListener("visibilitychange", seen);
  };
}
