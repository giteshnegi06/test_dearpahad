"use client";

import { useState } from "react";
import { type Address, states } from "@/data/address";
import { mobileNumber } from "@/data/mobile";
import { errorText } from "@/store/api/api";
import { field, mainButton, textButton } from "../formStyles";

type Values = Address & { label: string };
type Field = keyof Address;

const fields: {
  name: Exclude<Field, "state">;
  label: string;
  autoComplete: string;
  maxLength: number;
  isOptional?: boolean;
  isWide?: boolean;
  inputMode?: "numeric" | "tel";
}[] = [
  { name: "name", label: "Full name", autoComplete: "name", maxLength: 80 },
  { name: "phone", label: "Mobile number for the courier", autoComplete: "tel-national", maxLength: 16, inputMode: "tel" },
  { name: "line1", label: "House number and street", autoComplete: "address-line1", maxLength: 120, isWide: true },
  { name: "line2", label: "Area", autoComplete: "address-line2", maxLength: 120, isOptional: true },
  { name: "landmark", label: "Landmark", autoComplete: "off", maxLength: 120, isOptional: true },
  { name: "pincode", label: "PIN code", autoComplete: "postal-code", maxLength: 6, inputMode: "numeric" },
  { name: "city", label: "City", autoComplete: "address-level2", maxLength: 60 },
];

/** The first thing that is missing or cannot be right. */
function findMistake(address: Address): [Field, string] | undefined {
  if (address.name.length < 2) return ["name", "Enter the full name."];
  if (!mobileNumber(address.phone))
    return ["phone", "Enter a valid 10-digit mobile number."];
  if (address.line1.length < 3)
    return ["line1", "Enter the house number and street."];
  if (!/^[1-9]\d{5}$/.test(address.pincode))
    return ["pincode", "Enter a valid 6-digit PIN code."];
  if (address.city.length < 2) return ["city", "Enter the city."];
  if (!address.state) return ["state", "Choose a state."];
}

type AddressFormProps = {
  /** What the fields start with. */
  start?: Partial<Values>;
  button?: string;
  /** Asks whether it is a home or an office. Only saved addresses need that. */
  withLabel?: boolean;
  /** Has to throw the error of the API if the address is refused. */
  onSave: (address: Values) => Promise<unknown>;
  onCancel?: () => void;
};

export default function AddressForm({
  start,
  button = "Save address",
  withLabel = false,
  onSave,
  onCancel,
}: AddressFormProps) {
  const [error, setError] = useState<{ field?: Field; text: string }>();
  const [busy, setBusy] = useState(false);

  const save = async (form: HTMLFormElement) => {
    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    const address: Values = {
      name: text("name"),
      phone: mobileNumber(text("phone")) ?? text("phone"),
      line1: text("line1"),
      line2: text("line2") || null,
      landmark: text("landmark") || null,
      city: text("city"),
      state: text("state"),
      pincode: text("pincode"),
      label: text("label") || "Home",
    };
    const mistake = findMistake(address);
    if (mistake) {
      setError({ field: mistake[0], text: mistake[1] });
      const wrong = form.elements.namedItem(mistake[0]);
      if (wrong instanceof HTMLElement) wrong.focus();
      return;
    }
    setBusy(true);
    try {
      await onSave(address);
    } catch (failure) {
      setError({ text: errorText(failure) });
    }
    setBusy(false);
  };

  return (
    <form
      noValidate
      onChange={() => setError(undefined)}
      onSubmit={(event) => {
        event.preventDefault();
        if (!busy) void save(event.currentTarget);
      }}
      className="login-step grid gap-4 sm:grid-cols-2"
    >
      {withLabel && (
        <fieldset className="flex gap-2 sm:col-span-2">
          <legend className="sr-only">Kind of address</legend>
          {["Home", "Work", "Other"].map((kind) => (
            <label
              key={kind}
              className="cursor-pointer rounded-full border border-taupe px-5 py-2 text-sm font-bold text-forest transition-colors hover:border-forest has-checked:border-forest has-checked:bg-forest has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest"
            >
              <input
                type="radio"
                name="label"
                value={kind}
                defaultChecked={(start?.label ?? "Home") === kind}
                className="sr-only"
              />
              {kind}
            </label>
          ))}
        </fieldset>
      )}
      {fields.map(({ name, label, isOptional, isWide, ...input }) => (
        <label
          key={name}
          className={`flex flex-col gap-2 text-sm font-bold text-forest ${isWide ? "sm:col-span-2" : ""}`}
        >
          <span>
            {label}
            {isOptional && (
              <span className="font-medium text-umber"> (optional)</span>
            )}
          </span>
          <input
            {...input}
            name={name}
            type={name === "phone" ? "tel" : "text"}
            defaultValue={start?.[name] ?? ""}
            aria-invalid={error?.field === name}
            aria-describedby="address-error"
            className={`${field} font-medium`}
          />
        </label>
      ))}
      <label className="flex flex-col gap-2 text-sm font-bold text-forest">
        State
        <span className="relative flex items-center">
          <select
            name="state"
            autoComplete="address-level1"
            defaultValue={start?.state ?? ""}
            aria-invalid={error?.field === "state"}
            aria-describedby="address-error"
            className={`menu-select ${field} cursor-pointer appearance-none truncate pr-10! font-medium`}
          >
            <option value="">Choose a state</option>
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
          <svg
            aria-hidden
            viewBox="0 0 8 5"
            className="pointer-events-none absolute right-4 w-2.5 fill-none stroke-current stroke-[1.2]"
          >
            <path d="M1 1L4 4L7 1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </label>
      <p
        id="address-error"
        role="alert"
        className="text-sm leading-[1.4] font-semibold text-rust empty:hidden sm:col-span-2"
      >
        {error?.text}
      </p>
      <div className="flex items-center gap-6 text-sm sm:col-span-2">
        <button
          type="submit"
          disabled={busy}
          className={`${mainButton} max-w-[220px]`}
        >
          {busy ? "Saving…" : button}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className={textButton}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
