/** Grey blocks in the shape of an account page, until it is there. */
export function AccountPageSkeleton() {
  return (
    <div role="status" aria-label="Loading" className="flex flex-col gap-6">
      {["h-12 max-w-[260px]", "h-36 sm:h-44", "h-64", "h-52"].map((size) => (
        <span
          key={size}
          className={`relative block w-full overflow-hidden rounded-3xl ${size}`}
        >
          <span className="skeleton" />
        </span>
      ))}
    </div>
  );
}

/** The same with the menu beside it. */
export default function AccountSkeleton() {
  return (
    <div className="page-container grid items-start gap-6 py-6 sm:py-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8 lg:py-14 xl:grid-cols-[300px_minmax(0,1fr)]">
      <span className="relative block h-[200px] overflow-hidden rounded-3xl sm:h-[224px] lg:h-[580px]">
        <span className="skeleton" />
      </span>
      <AccountPageSkeleton />
    </div>
  );
}
