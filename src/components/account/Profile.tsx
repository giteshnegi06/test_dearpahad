"use client";

import { useState } from "react";
import { useSession } from "@/hooks/useSession";
import { useShop } from "@/hooks/useShop";
import { errorText } from "@/store/api/api";
import { useSaveNameMutation } from "@/store/api/account";
import { useAppDispatch } from "@/store/hooks";
import { userChanged } from "@/store/slices/session";
import type { User } from "@/store/types";
import { field, mainButton } from "../formStyles";
import { AccountCard, AccountTitle } from "./AccountParts";
import AddressBook from "./AddressBook";
import ContactRow from "./ContactRow";

export default function Profile() {
  const { user } = useSession();
  const { loginWith } = useShop().config;
  if (!user) return null;

  return (
    <div className="flex flex-col gap-6">
      <AccountTitle>My profile</AccountTitle>
      <AccountCard id="personal-title" title="Personal information">
        <NameForm user={user} />
        {(["phone", "email"] as const).map((kind) => (
          <ContactRow
            key={kind}
            user={user}
            kind={kind}
            canChange={loginWith.includes(kind)}
          />
        ))}
        <p className="text-[13px] leading-[1.5] text-umber">
          You can log in with your mobile number or your email address. We
          confirm a new one with a code.
        </p>
      </AccountCard>
      <AddressBook user={user} />
    </div>
  );
}

function NameForm({ user }: { user: User }) {
  const [name, setName] = useState(user.name);
  const [note, setNote] = useState<{ text: string; isError: boolean }>();
  const [saveName, { isLoading }] = useSaveNameMutation();
  const dispatch = useAppDispatch();
  const typed = name.trim();

  const save = async () => {
    if (typed.length < 2)
      return setNote({ text: "Enter your name.", isError: true });
    const { data, error } = await saveName({ name: typed });
    if (data) dispatch(userChanged(data));
    setNote(
      data
        ? { text: "Saved.", isError: false }
        : { text: errorText(error), isError: true },
    );
  };

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (!isLoading) void save();
      }}
      className="flex flex-col gap-2"
    >
      <label
        htmlFor="profile-name"
        className="text-sm font-bold text-forest"
      >
        Name
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="profile-name"
          type="text"
          autoComplete="name"
          maxLength={80}
          value={name}
          aria-describedby="profile-name-note"
          onChange={(event) => {
            setName(event.target.value);
            setNote(undefined);
          }}
          className={`${field} font-medium sm:max-w-[396px]`}
        />
        <button
          type="submit"
          disabled={isLoading || typed === user.name}
          className={`${mainButton} sm:max-w-[140px]`}
        >
          {isLoading ? "Saving…" : "Save"}
        </button>
      </div>
      <p
        id="profile-name-note"
        role="status"
        className={`text-sm leading-[1.4] font-semibold empty:hidden ${note?.isError ? "text-rust" : "text-forest"}`}
      >
        {note?.text}
      </p>
    </form>
  );
}
