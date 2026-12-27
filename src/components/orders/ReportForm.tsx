"use client";

import { useState } from "react";
import { shrinkPhoto } from "@/data/shrinkPhoto";
import { errorText } from "@/store/api/api";
import {
  useAddReturnPhotosMutation,
  useReportProblemMutation,
} from "@/store/api/orders";
import { useAppDispatch } from "@/store/hooks";
import { messageShown } from "@/store/slices/messages";
import type { Order, ReturnReason } from "@/store/types";
import { mainButton, textButton } from "../formStyles";
import QuantityStepper from "../QuantityStepper";
import { reasons } from "./orderText";

const mostPhotos = 5;
const mostBytes = 8 * 1024 * 1024;
const legend = "mb-2 text-sm font-bold text-forest";
const choice =
  "flex cursor-pointer items-center gap-3 text-[15px] leading-[1.4] font-semibold";

type ReportFormProps = {
  order: Order;
  onSent: () => void;
  /** Without it the form has no "Close". */
  onClose?: () => void;
};

/** Something is wrong with a delivered parcel: what, what the customer wants, and photos of it. */
export default function ReportForm({
  order,
  onSent,
  onClose,
}: ReportFormProps) {
  /** Packs with a problem, by the id of their line. */
  const [chosen, setChosen] = useState<Record<string, number>>(
    order.items.length === 1 ? { [order.items[0].id]: 1 } : {},
  );
  const [photos, setPhotos] = useState<File[]>([]);
  const [error, setError] = useState<string>();
  const [report, { isLoading: isReporting }] = useReportProblemMutation();
  const [addPhotos, { isLoading: isUploading }] = useAddReturnPhotosMutation();
  const dispatch = useAppDispatch();
  const [isShrinking, setShrinking] = useState(false);
  const busy = isReporting || isShrinking || isUploading;

  const send = async (form: FormData) => {
    const details = String(form.get("details")).trim();
    const items = Object.entries(chosen).map(([itemId, quantity]) => ({
      itemId,
      quantity,
    }));
    if (items.length === 0) return setError("Choose the products.");
    if (details.length < 10)
      return setError("Tell us in a few words what is wrong.");
    const { data, error } = await report({
      number: order.number,
      report: {
        reason: form.get("reason") as ReturnReason,
        wanted: form.get("wanted") as "replacement" | "refund",
        details,
        items,
      },
    });
    if (!data) return setError(errorText(error));

    // The report itself is safe with us now, even if the photos fail.
    setShrinking(true);
    const small = await Promise.all(photos.map(shrinkPhoto));
    setShrinking(false);
    const upload = small.length
      ? await addPhotos({ id: data.id, photos: small })
      : undefined;
    dispatch(
      messageShown(
        upload?.error
          ? {
              title: "Your report is sent, but not the photos",
              text: errorText(upload.error),
              isError: true,
            }
          : {
              title: "Thank you, we have your report",
              text: "We look at it and answer you here.",
            },
      ),
    );
    onSent();
  };

  return (
    <form
      noValidate
      onChange={() => setError(undefined)}
      onSubmit={(event) => {
        event.preventDefault();
        if (!busy) void send(new FormData(event.currentTarget));
      }}
      className="flex flex-col gap-6"
    >
      <fieldset>
        <legend className={legend}>Which products?</legend>
        <ul className="flex flex-col gap-3">
          {order.items.map(({ id, name, size, quantity }) => (
            <li
              key={id}
              className="flex min-h-9 flex-wrap items-center justify-between gap-2"
            >
              <label className={choice}>
                <input
                  type="checkbox"
                  checked={id in chosen}
                  onChange={({ target }) =>
                    setChosen(
                      Object.fromEntries([
                        ...Object.entries(chosen).filter(([key]) => key !== id),
                        ...(target.checked ? [[id, 1]] : []),
                      ]),
                    )
                  }
                  className="size-4 accent-forest"
                />
                {name}, {size}
              </label>
              {id in chosen && quantity > 1 && (
                <QuantityStepper
                  label={`Packs of ${name} with a problem`}
                  quantity={chosen[id]}
                  max={quantity}
                  onChange={(next) => setChosen({ ...chosen, [id]: next })}
                  className="h-9 w-[104px] bg-linen"
                />
              )}
            </li>
          ))}
        </ul>
      </fieldset>

      <fieldset>
        <legend className={legend}>What is wrong?</legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {reasons.map(({ value, label }, index) => (
            <label key={value} className={choice}>
              <input
                type="radio"
                name="reason"
                value={value}
                defaultChecked={index === 0}
                className="size-4 shrink-0 accent-forest"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2 text-sm font-bold text-forest">
        Please describe it
        <textarea
          name="details"
          rows={3}
          maxLength={1000}
          placeholder="For example: the jar arrived with a cracked lid."
          className="w-full rounded-xl border border-taupe bg-linen px-4 py-3 text-base font-medium text-ink outline-none transition-colors focus:border-forest"
        />
      </label>

      <div className="flex flex-col items-start gap-3">
        <p className="text-sm font-bold text-forest">
          Photos of the box and the product{" "}
          <span className="font-medium text-umber">(up to {mostPhotos})</span>
        </p>
        <ul className="flex flex-col gap-1.5 self-stretch text-sm empty:hidden">
          {photos.map((photo, index) => (
            <li
              key={`${photo.name} ${index}`}
              className="flex items-center justify-between gap-4 rounded-lg bg-oat px-3 py-2"
            >
              <span className="min-w-0 truncate">{photo.name}</span>
              <button
                type="button"
                onClick={() =>
                  setPhotos(photos.filter((other) => other !== photo))
                }
                className={textButton}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
        {photos.length < mostPhotos && (
          <label className="cursor-pointer rounded-full border border-taupe px-5 py-2.5 text-sm font-bold text-forest transition-colors hover:border-forest has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest">
            Add photos
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={({ target }) => {
                const added = [...(target.files ?? [])];
                target.value = "";
                const fitting = added.filter(({ size }) => size <= mostBytes);
                setPhotos([...photos, ...fitting].slice(0, mostPhotos));
                if (fitting.length < added.length)
                  setError("Each photo can have up to 8 MB.");
              }}
              className="sr-only"
            />
          </label>
        )}
      </div>

      <fieldset>
        <legend className={legend}>What do you want?</legend>
        <div className="flex gap-2">
          {(["replacement", "refund"] as const).map((wanted, index) => (
            <label
              key={wanted}
              className="cursor-pointer rounded-full border border-taupe px-5 py-2 text-sm font-bold text-forest capitalize transition-colors hover:border-forest has-checked:border-forest has-checked:bg-forest has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest"
            >
              <input
                type="radio"
                name="wanted"
                value={wanted}
                defaultChecked={index === 0}
                className="sr-only"
              />
              {wanted}
            </label>
          ))}
        </div>
      </fieldset>

      <p
        role="alert"
        className="text-sm font-semibold text-rust empty:hidden"
      >
        {error}
      </p>
      <div className="flex items-center gap-6 text-sm">
        <button
          type="submit"
          disabled={busy}
          className={`${mainButton} max-w-[200px]`}
        >
          {busy ? "Sending…" : "Send report"}
        </button>
        {onClose && (
          <button type="button" onClick={onClose} className={textButton}>
            Close
          </button>
        )}
      </div>
    </form>
  );
}
