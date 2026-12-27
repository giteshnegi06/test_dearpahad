"use client";

import { useState } from "react";
import { errorText } from "@/store/api/api";
import { textButton } from "../formStyles";

const reasons = [
  "I ordered by mistake",
  "I want other products or packs",
  "It takes too long",
  "Another reason",
];

type CancelFormProps = {
  isPaid: boolean;
  onKeep: () => void;
  /** Has to throw the error of the API if it is too late. */
  onCancel: (reason: string) => Promise<unknown>;
};

export default function CancelForm({
  isPaid,
  onKeep,
  onCancel,
}: CancelFormProps) {
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        const reason = String(new FormData(event.currentTarget).get("reason"));
        setBusy(true);
        try {
          await onCancel(reason);
        } catch (failure) {
          setError(errorText(failure));
        }
        setBusy(false);
      }}
      className="flex flex-col gap-4 text-sm"
    >
      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-3 leading-[1.5] text-umber">
          Cancelling is free.
          {isPaid && " We pay back the full amount."} Why do you cancel?
        </legend>
        {reasons.map((reason, index) => (
          <label
            key={reason}
            className="flex cursor-pointer items-center gap-3 text-[15px] font-semibold"
          >
            <input
              type="radio"
              name="reason"
              value={reason}
              defaultChecked={index === 0}
              className="size-4 accent-forest"
            />
            {reason}
          </label>
        ))}
      </fieldset>
      <p role="alert" className="font-semibold text-rust empty:hidden">
        {error}
      </p>
      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={busy}
          className="h-11 cursor-pointer rounded-full bg-rust px-6 font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {busy ? "Please wait…" : "Cancel this order"}
        </button>
        <button type="button" onClick={onKeep} className={textButton}>
          Keep the order
        </button>
      </div>
    </form>
  );
}
