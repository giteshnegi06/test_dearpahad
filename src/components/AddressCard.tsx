"use client";

import { useActionState, useState, useTransition } from "react";
import { type Answer, removeAddress, saveAddress } from "@/app/account/actions";
import { type Address, states } from "@/data/orders";
import { field, mainButton, textButton } from "./formStyles";
import { PinIcon } from "./icons";

const label = "flex flex-col gap-2 text-sm font-bold text-forest";

type AddressCardProps = { name: string; address?: Address };

/** Delivery address on the profile page: shown, or as a form to add and change it. */
export default function AddressCard({ name, address }: AddressCardProps) {
  const [editing, setEditing] = useState(false);
  const [removing, startRemoving] = useTransition();

  return (
    <section
      aria-labelledby="address-title"
      className="flex flex-col gap-5 rounded-3xl bg-ivory p-5 sm:p-7"
    >
      <h2
        id="address-title"
        className="font-serif text-2xl leading-[1.2] font-semibold text-forest"
      >
        Delivery address
      </h2>

      {editing ? (
        <AddressForm
          name={name}
          address={address}
          onDone={() => setEditing(false)}
        />
      ) : address ? (
        <div className="flex gap-4 rounded-2xl bg-oat p-4 sm:p-5">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#ffd79a] text-forest [&_svg]:size-5">
            <PinIcon />
          </span>
          <div className="min-w-0 flex-1">
            <address className="text-[15px] leading-[1.55] wrap-break-word text-umber not-italic">
              <span className="text-[13px] font-bold text-clay">
                {address.label}
              </span>
              <br />
              <strong className="text-ink">{address.name}</strong>
              <br />
              {address.line1}
              {address.line2 && `, ${address.line2}`}
              <br />
              {address.city}, {address.state} {address.pincode}
            </address>
            <div className="mt-3 flex gap-5 text-sm">
              <button
                type="button"
                onClick={() => setEditing(true)}
                className={textButton}
              >
                Edit
              </button>
              <button
                type="button"
                disabled={removing}
                onClick={() => startRemoving(removeAddress)}
                className={textButton}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="flex h-24 cursor-pointer items-center justify-center gap-2.5 rounded-2xl border-[1.5px] border-dashed border-taupe text-[15px] font-bold text-forest transition-colors hover:border-forest hover:bg-linen"
        >
          <PinIcon />
          Add an address
        </button>
      )}
    </section>
  );
}

function AddressForm({
  name,
  address,
  onDone,
}: AddressCardProps & { onDone: () => void }) {
  const [answer, save, busy] = useActionState(
    async (_: Answer | null, form: FormData) => {
      const result = await saveAddress(form);
      if (!result.error) onDone();
      // React empties the fields after sending, so what was typed goes back into them.
      return { ...result, typed: form };
    },
    null,
  );
  const value = (key: keyof Address) =>
    (answer?.typed.get(key) as string | null) ?? address?.[key] ?? "";

  return (
    <form
      action={save}
      noValidate
      className="login-step grid gap-4 sm:grid-cols-2"
    >
      <fieldset className="flex gap-2 sm:col-span-2">
        <legend className="sr-only">Kind of address</legend>
        {(["Home", "Work", "Other"] as const).map((kind) => (
          <label
            key={kind}
            className="cursor-pointer rounded-full border border-taupe px-5 py-2 text-sm font-bold text-forest transition-colors hover:border-forest has-checked:border-forest has-checked:bg-forest has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest"
          >
            <input
              type="radio"
              name="label"
              value={kind}
              defaultChecked={(value("label") || "Home") === kind}
              className="sr-only"
            />
            {kind}
          </label>
        ))}
      </fieldset>
      <label className={label}>
        Full name
        <input
          name="name"
          type="text"
          autoComplete="name"
          maxLength={80}
          defaultValue={value("name") || name}
          className={`${field} font-medium`}
        />
      </label>
      <label className={label}>
        PIN code
        <input
          name="pincode"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={6}
          defaultValue={value("pincode")}
          className={`${field} font-medium`}
        />
      </label>
      <label className={`${label} sm:col-span-2`}>
        House number and street
        <input
          name="line1"
          type="text"
          autoComplete="address-line1"
          maxLength={120}
          defaultValue={value("line1")}
          className={`${field} font-medium`}
        />
      </label>
      <label className={`${label} sm:col-span-2`}>
        <span>
          Area or landmark{" "}
          <span className="font-medium text-umber">(optional)</span>
        </span>
        <input
          name="line2"
          type="text"
          autoComplete="address-line2"
          maxLength={120}
          defaultValue={value("line2")}
          className={`${field} font-medium`}
        />
      </label>
      <label className={label}>
        City
        <input
          name="city"
          type="text"
          autoComplete="address-level2"
          maxLength={60}
          defaultValue={value("city")}
          className={`${field} font-medium`}
        />
      </label>
      <label className={label}>
        State
        <span className="relative flex items-center">
          <select
            // A select ignores a new defaultValue, so a new one takes its place.
            key={value("state")}
            name="state"
            autoComplete="address-level1"
            defaultValue={value("state")}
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
            <path
              d="M1 1L4 4L7 1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </label>
      <p
        role="alert"
        className="text-sm leading-[1.4] font-semibold text-rust empty:hidden sm:col-span-2"
      >
        {answer?.error}
      </p>
      <div className="flex items-center gap-6 text-sm sm:col-span-2">
        <button
          type="submit"
          disabled={busy}
          className={`${mainButton} max-w-[200px]`}
        >
          {busy ? "Saving…" : "Save address"}
        </button>
        <button type="button" onClick={onDone} className={textButton}>
          Cancel
        </button>
      </div>
    </form>
  );
}
