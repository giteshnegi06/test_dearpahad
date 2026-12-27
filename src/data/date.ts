const show = (options: Intl.DateTimeFormatOptions) => (iso: string) =>
  new Date(iso).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    ...options,
  });

/** "27 Dec 2026" */
export const showDate = show({
  day: "numeric",
  month: "short",
  year: "numeric",
});
/** "27 Dec" */
export const showDay = show({ day: "numeric", month: "short" });
/** "27 Dec, 4:05 pm" */
export const showTime = show({
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
});

/** "2 Jan – 6 Jan" */
export const showRange = ({ from, to }: { from: string; to: string }) =>
  from === to ? showDay(from) : `${showDay(from)} – ${showDay(to)}`;
