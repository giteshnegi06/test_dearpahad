"use client";

import { openLogin } from "@/data/login";
import { useSession } from "@/hooks/useSession";
import { errorText } from "@/store/api/api";
import { useTellWhenBackMutation } from "@/store/api/wishlist";

/** In place of the buttons of a sold out pack: one message as soon as it can be bought again. */
export default function StockAlert({
  slug,
  size,
}: {
  slug: string;
  size: string;
}) {
  const { status } = useSession();
  const [tell, { data, error, isLoading, originalArgs }] =
    useTellWhenBackMutation();
  // The answer belongs to the size it was asked for.
  const isAnswered = originalArgs?.size === size;

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-taupe bg-oat px-4 py-3.5">
      <p className="text-[15px] leading-[1.4] font-bold text-rust">
        This pack is sold out
      </p>
      {isAnswered && data ? (
        <p
          role="status"
          className="text-sm leading-[1.45] font-semibold text-forest"
        >
          {data.message}
        </p>
      ) : (
        <button
          type="button"
          disabled={isLoading}
          onClick={() =>
            status === "member" ? void tell({ slug, size }) : openLogin("")
          }
          className="h-[45px] cursor-pointer rounded-full bg-forest px-6 text-xs leading-[1.2] font-bold tracking-[1.2px] text-white uppercase transition-colors hover:bg-moss disabled:opacity-60"
        >
          Tell me when it is back
        </button>
      )}
      <p
        role="alert"
        className="text-sm leading-[1.4] font-semibold text-rust empty:hidden"
      >
        {isAnswered && error ? errorText(error) : null}
      </p>
    </div>
  );
}
