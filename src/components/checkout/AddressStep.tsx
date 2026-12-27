"use client";

import { useState } from "react";
import type { Address } from "@/data/address";
import { useSession } from "@/hooks/useSession";
import { useSaveAddressMutation } from "@/store/api/account";
import type { SavedAddress } from "@/store/types";
import AddressForm from "../account/AddressForm";
import AddressText from "../account/AddressText";
import { textButton } from "../formStyles";

type AddressStepProps = {
  /** Undefined while they load. Visitors without an account have at most one. */
  addresses?: (Address | SavedAddress)[];
  chosen?: Address;
  onChoose: (id: string) => void;
  onGuestAddress: (address: Address) => void;
};

/** Saved addresses to choose from, and a form for a new one. */
export default function AddressStep({
  addresses,
  chosen,
  onChoose,
  onGuestAddress,
}: AddressStepProps) {
  const { user } = useSession();
  const [save] = useSaveAddressMutation();
  const [adding, setAdding] = useState(false);

  if (!addresses)
    return (
      <span className="relative block h-28 overflow-hidden rounded-2xl">
        <span className="skeleton" />
      </span>
    );

  if (adding || addresses.length === 0)
    return (
      <AddressForm
        // New customers tell their name while this form is already behind the login.
        key={user?.name}
        withLabel={Boolean(user)}
        button="Deliver here"
        start={
          user
            ? { name: user.name, phone: user.phone ?? "" }
            : (chosen ?? undefined)
        }
        onCancel={addresses.length > 0 ? () => setAdding(false) : undefined}
        onSave={async ({ label, ...address }) => {
          if (user) {
            const known = new Set(
              addresses.map((other) => "id" in other && other.id),
            );
            const list = await save({
              address: { ...address, label },
            }).unwrap();
            const added = list.find(({ id }) => !known.has(id));
            if (added) onChoose(added.id);
          } else onGuestAddress(address);
          setAdding(false);
        }}
      />
    );

  return (
    <>
      <fieldset className="grid gap-3 sm:grid-cols-2">
        <legend className="sr-only">Choose a delivery address</legend>
        {addresses.map((address, index) => (
          <label
            key={"id" in address ? address.id : index}
            className="flex cursor-pointer gap-3 rounded-2xl border-[1.5px] border-taupe p-4 transition-colors hover:border-moss has-checked:border-moss has-checked:bg-linen has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest"
          >
            <input
              type="radio"
              name="address"
              checked={address === chosen}
              onChange={() => "id" in address && onChoose(address.id)}
              className="mt-1 size-4 shrink-0 accent-forest"
            />
            <span className="min-w-0">
              {"label" in address && (
                <span className="block text-[13px] leading-[1.55] font-bold text-clay">
                  {address.label}
                </span>
              )}
              <AddressText address={address} />
            </span>
          </label>
        ))}
      </fieldset>
      {addresses.length < 10 && (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className={`${textButton} self-start text-sm`}
        >
          {user ? "Add another address" : "Change address"}
        </button>
      )}
    </>
  );
}
