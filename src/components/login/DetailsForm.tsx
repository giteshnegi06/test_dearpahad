"use client";

import { useState } from "react";
import { useShop } from "@/hooks/useShop";
import { errorText } from "@/store/api/api";
import { useSaveNameMutation } from "@/store/api/account";
import {
  useCheckContactCodeMutation,
  useSendContactCodeMutation,
} from "@/store/api/auth";
import { useAppDispatch } from "@/store/hooks";
import { userChanged } from "@/store/slices/session";
import type { CodeSent, Contact, User } from "@/store/types";
import { field, mainButton, textButton } from "../formStyles";
import CodeForm from "./CodeForm";
import ContactField, { readContact, showContact } from "./ContactField";

type DetailsFormProps = { user: User; onDone: () => void };

/**
 * Last step of signing up: the name, and whichever of email and mobile number is still missing. That one
 * is optional, and confirmed with a code of its own.
 */
export default function DetailsForm({ user, onDone }: DetailsFormProps) {
  const { loginWith } = useShop().config;
  const [name, setName] = useState(user.name);
  const [text, setText] = useState("");
  const [errors, setErrors] = useState<{ name?: string; contact?: string }>({});
  const [sent, setSent] = useState<{ contact: Contact; answer: CodeSent }>();
  const [saveName, { isLoading: isSaving }] = useSaveNameMutation();
  const [sendCode, { isLoading: isSending }] = useSendContactCodeMutation();
  const [checkCode] = useCheckContactCodeMutation();
  const dispatch = useAppDispatch();
  const missing = loginWith.find((kind) => !user[kind]);
  const isBusy = isSaving || isSending;

  if (sent)
    return (
      <CodeForm
        sent={sent.answer}
        to={showContact(sent.contact)}
        onChange={() => setSent(undefined)}
        onCode={async (code) => {
          dispatch(userChanged(await checkCode(code).unwrap()));
          onDone();
        }}
      >
        <button type="button" onClick={onDone} className={textButton}>
          Skip for now
        </button>
      </CodeForm>
    );

  const save = async () => {
    if (name.trim().length < 2) return setErrors({ name: "Enter your name." });
    const typed =
      missing && text.trim() ? readContact(missing, text) : undefined;
    if (typed?.error !== undefined) return setErrors({ contact: typed.error });

    const saved = await saveName({ name: name.trim() });
    if (!saved.data) return setErrors({ name: errorText(saved.error) });
    // The popup stays open: with a name the account counts as complete, whatever happens to the code.
    dispatch(userChanged(saved.data));
    if (!typed) return onDone();
    const { data, error } = await sendCode(typed.contact);
    if (data) setSent({ contact: typed.contact, answer: data });
    else setErrors({ contact: errorText(error) });
  };

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (!isBusy) void save();
      }}
      className="login-step flex flex-col gap-4"
    >
      <label className="flex flex-col gap-2 text-sm font-bold text-forest">
        Name
        <input
          type="text"
          autoComplete="name"
          maxLength={80}
          value={name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby="name-error"
          onChange={(event) => {
            setName(event.target.value);
            setErrors({});
          }}
          className={`${field} font-medium`}
        />
      </label>
      <p
        id="name-error"
        role="alert"
        className="text-sm leading-[1.4] font-semibold text-rust empty:hidden"
      >
        {errors.name}
      </p>
      {missing && (
        <ContactField
          kind={missing}
          value={text}
          error={errors.contact}
          isOptional
          onChange={(value) => {
            setText(value);
            setErrors({});
          }}
        />
      )}
      <button type="submit" disabled={isBusy} className={mainButton}>
        {isBusy ? "Saving…" : "Create account"}
      </button>
    </form>
  );
}
