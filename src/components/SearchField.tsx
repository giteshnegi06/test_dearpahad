"use client";

import { useRouter } from "next/navigation";
import {
  type FocusEvent,
  type SubmitEvent,
  useId,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { CloseIcon, SearchIcon } from "./icons";

type SearchFieldProps = {
  /** Classes of the icon button. */
  className: string;
  /** The icon stands left of the logo, so the field grows to the right. */
  fromLeft?: boolean;
};

/**
 * Search icon of the header. It opens a text field that grows from the icon towards the logo; up to
 * tablet size there is no room beside the logo, so the field covers it there. The products that match
 * are shown on the shop page. The movement is in globals.css.
 */
export default function SearchField({
  className,
  fromLeft = false,
}: SearchFieldProps) {
  const id = useId();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    // Phones show their keyboard only when the field gets the focus within the tap itself.
    flushSync(() => setOpen(!open));
    if (!open) inputRef.current?.focus({ preventScroll: true });
  };

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = inputRef.current?.value.trim();
    if (!text) return inputRef.current?.focus();
    inputRef.current?.blur();
    setOpen(false);
    router.push(`/shop?${new URLSearchParams({ q: text })}`);
  };

  // A tap elsewhere closes the field. Changing to another window does not: the field keeps the focus.
  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    if (document.activeElement === event.target) return;
    setOpen(false);
  };

  return (
    <div
      onBlur={onBlur}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        buttonRef.current?.focus();
      }}
      data-search-open={open || undefined}
      className="search relative"
    >
      <form
        id={id}
        role="search"
        action="/shop"
        inert={!open}
        onSubmit={onSubmit}
        data-from-left={fromLeft || undefined}
        className={`search-field absolute top-1/2 flex h-10 items-center rounded-full border border-taupe bg-ivory text-ink clear:border-white/55 clear:bg-white/12 clear:text-white md:h-11 ${fromLeft ? "left-0 flex-row-reverse pl-9" : "right-0 pr-9 md:pr-11"}`}
      >
        <button
          type="submit"
          aria-label="Show results"
          className={`flex h-full w-10 shrink-0 cursor-pointer items-center justify-center text-umber transition-colors hover:text-forest clear:text-white clear:hover:text-white/75 [&_svg]:size-[18px] ${fromLeft ? "pr-1" : "pl-1"}`}
        >
          <SearchIcon />
        </button>
        <input
          ref={inputRef}
          type="search"
          name="q"
          enterKeyHint="search"
          autoComplete="off"
          aria-label="Search products"
          placeholder="Search products"
          className="h-full w-full min-w-0 bg-transparent text-base font-medium outline-none placeholder:text-umber clear:placeholder:text-white/90 max-[389px]:placeholder:text-sm md:text-[15px] [&::-webkit-search-cancel-button]:hidden"
        />
      </form>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Close search" : "Search"}
        // Keeps the focus in the field, which would otherwise close before the click arrives.
        onMouseDown={(event) => event.preventDefault()}
        onClick={toggle}
        className={`search-button relative cursor-pointer ${className} ${open ? "text-forest hover:bg-transparent! hover:text-clay clear:text-white clear:hover:text-white/75" : ""}`}
      >
        <SearchIcon />
        <CloseIcon />
      </button>
    </div>
  );
}
