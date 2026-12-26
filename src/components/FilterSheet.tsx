"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { CloseIcon, FilterIcon } from "./icons";

type FilterSheetProps = {
  /** A filter is chosen, which puts a dot on the icon. */
  active: boolean;
  /** The list of filters. Choosing one closes the panel. */
  children: ReactNode;
};

/** Filter button of the shop on phones and tablets, with the panel it opens at the bottom of the screen. */
export default function FilterSheet({ active, children }: FilterSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    // The Back button changes the page below the panel, so the panel gets out of the way.
    window.addEventListener("popstate", close);
    return () => window.removeEventListener("popstate", close);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-taupe bg-ivory pr-3.5 pl-3 text-[13px] font-semibold text-forest transition-colors hover:border-forest lg:hidden"
      >
        <span className="relative [&_svg]:size-4">
          <FilterIcon />
          {active && (
            <span className="absolute -top-1 -right-1 size-2 rounded-full bg-clay ring-2 ring-ivory" />
          )}
        </span>
        Filter
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Filter by category"
        // The panel's content fills the dialog, so only a click on the dimmed page lands on the dialog itself.
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="filter-sheet fixed inset-x-0 top-auto bottom-0 mx-auto my-0 max-h-[85dvh] w-full max-w-[520px] overflow-y-auto overscroll-contain rounded-t-3xl bg-ivory text-ink"
      >
        <div className="px-5 pt-4 pb-[max(20px,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between pb-2">
            <h2 className="font-serif text-[26px] leading-[1.2] font-semibold text-forest">
              Filter
            </h2>
            <button
              type="button"
              aria-label="Close filter"
              onClick={close}
              className="-mr-2 flex size-11 cursor-pointer items-center justify-center rounded-full text-forest transition-colors hover:bg-oat"
            >
              <CloseIcon />
            </button>
          </div>
          <div onClick={close}>{children}</div>
        </div>
      </dialog>
    </>
  );
}
