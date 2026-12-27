"use client";

import { useState } from "react";
import { errorText } from "@/store/api/api";
import {
  useGetAddressesQuery,
  useRemoveAddressMutation,
  useSaveAddressMutation,
} from "@/store/api/account";
import type { User } from "@/store/types";
import { textButton } from "../formStyles";
import { PinIcon } from "../icons";
import { AccountCard } from "./AccountParts";
import AddressForm from "./AddressForm";
import AddressText from "./AddressText";

const most = 10;

/** The saved delivery addresses on the profile page. */
export default function AddressBook({ user }: { user: User }) {
  const { data: addresses, error: loadError } = useGetAddressesQuery();
  const [save, saving] = useSaveAddressMutation();
  const [remove, removing] = useRemoveAddressMutation();
  /** Id of the address in the form, or "new". */
  const [editing, setEditing] = useState<string>();
  const edited = addresses?.find(({ id }) => id === editing);
  const busy = saving.isLoading || removing.isLoading;
  const error = loadError ?? removing.error;

  return (
    <AccountCard id="address-title" title="Delivery addresses">
      {error && (
        <p role="alert" className="text-sm font-semibold text-rust">
          {errorText(error)}
        </p>
      )}
      {editing ? (
        <AddressForm
          key={editing}
          withLabel
          start={edited ?? { name: user.name, phone: user.phone ?? "" }}
          onCancel={() => setEditing(undefined)}
          onSave={async (address) => {
            await save({
              id: edited?.id,
              address: { ...address, isDefault: edited?.isDefault ?? false },
            }).unwrap();
            setEditing(undefined);
          }}
        />
      ) : (
        <>
          <ul className="grid gap-4 empty:hidden xl:grid-cols-2">
            {addresses?.map((address) => (
              <li
                key={address.id}
                className="flex gap-4 rounded-2xl bg-oat p-4 sm:p-5"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#ffd79a] text-forest [&_svg]:size-5">
                  <PinIcon />
                </span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="text-[13px] leading-[1.55] font-bold text-clay">
                    {address.label}
                    {address.isDefault && (
                      <span className="font-semibold text-umber">
                        {" "}
                        · used first
                      </span>
                    )}
                  </p>
                  <AddressText address={address} />
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-3 text-sm">
                    <button
                      type="button"
                      onClick={() => setEditing(address.id)}
                      className={textButton}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void remove(address.id)}
                      className={textButton}
                    >
                      Remove
                    </button>
                    {!address.isDefault && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          void save({
                            id: address.id,
                            address: { ...address, isDefault: true },
                          })
                        }
                        className={textButton}
                      >
                        Use first
                      </button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          {addresses && addresses.length < most && (
            <button
              type="button"
              onClick={() => setEditing("new")}
              className="flex h-20 cursor-pointer items-center justify-center gap-2.5 rounded-2xl border-[1.5px] border-dashed border-taupe text-[15px] font-bold text-forest transition-colors hover:border-forest hover:bg-linen"
            >
              <PinIcon />
              Add an address
            </button>
          )}
        </>
      )}
    </AccountCard>
  );
}
