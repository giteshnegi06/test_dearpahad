"use client";

import Link from "next/link";
import { useState } from "react";
import { useShop } from "@/hooks/useShop";
import { errorText } from "@/store/api/api";
import {
  useCheckLoginCodeMutation,
  useSendLoginCodeMutation,
} from "@/store/api/auth";
import { useAppDispatch } from "@/store/hooks";
import { logIn } from "@/store/login";
import type { CodeSent, Contact, User } from "@/store/types";
import { mainButton, textButton } from "../formStyles";
import CodeForm from "./CodeForm";
import ContactField, {
  type ContactKind,
  readContact,
  showContact,
} from "./ContactField";

/**
 * Login and signup in one: mobile number or email address, then the code sent to it. Nobody needs a
 * password, and a new number or address gets its account the same way.
 */
export default function LoginForm({
  onDone,
}: {
  onDone: (user: User) => void;
}) {
  const { loginWith } = useShop().config;
  const [kind, setKind] = useState<ContactKind>(loginWith[0]);
  const [text, setText] = useState("");
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState<{ contact: Contact; answer: CodeSent }>();
  const [sendCode, { isLoading }] = useSendLoginCodeMutation();
  const [checkCode] = useCheckLoginCodeMutation();
  const dispatch = useAppDispatch();
  const other = loginWith.find((name) => name !== kind);

  if (sent)
    return (
      <CodeForm
        sent={sent.answer}
        to={showContact(sent.contact)}
        onChange={() => setSent(undefined)}
        onCode={async (code) => {
          const tokens = await checkCode(code).unwrap();
          await dispatch(logIn(tokens));
          onDone(tokens.user);
        }}
      />
    );

  const send = async () => {
    const typed = readContact(kind, text);
    if (typed.error !== undefined) return setError(typed.error);
    const { data, error } = await sendCode(typed.contact);
    if (data) setSent({ contact: typed.contact, answer: data });
    else setError(errorText(error));
  };

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (!isLoading) void send();
      }}
      className="login-step flex flex-col gap-4"
    >
      <ContactField
        kind={kind}
        value={text}
        error={error}
        onChange={(value) => {
          setText(value);
          setError(undefined);
        }}
      />
      <button type="submit" disabled={isLoading} className={mainButton}>
        {isLoading ? "Sending…" : "Get code"}
      </button>
      {other && (
        <button
          type="button"
          onClick={() => {
            setKind(other);
            setText("");
            setError(undefined);
          }}
          className={`${textButton} self-center text-sm`}
        >
          {other === "email" ? "Use email instead" : "Use mobile instead"}
        </button>
      )}
      <p className="text-[13px] leading-[1.5] text-umber">
        New here? The same step creates your account. By continuing, you agree
        to our{" "}
        <Link href="/terms" className={textButton}>
          Terms &amp; Conditions
        </Link>
        . Our{" "}
        <Link href="/privacy" className={textButton}>
          Privacy Policy
        </Link>{" "}
        says how we use your data.
      </p>
    </form>
  );
}
