"use client";

import { useState } from "react";
import { errorText } from "@/store/api/api";
import {
  useCheckContactCodeMutation,
  useSendContactCodeMutation,
} from "@/store/api/auth";
import { useAppDispatch } from "@/store/hooks";
import { userChanged } from "@/store/slices/session";
import type { CodeSent, Contact, User } from "@/store/types";
import { mainButton, textButton } from "../formStyles";
import { CheckIcon } from "../icons";
import CodeForm from "../login/CodeForm";
import ContactField, {
  type ContactKind,
  readContact,
  showContact,
} from "../login/ContactField";

type ContactRowProps = { user: User; kind: ContactKind; canChange: boolean };

/** Mobile number or email address on the profile page. A new one counts only after its code. */
export default function ContactRow({ user, kind, canChange }: ContactRowProps) {
  const [step, setStep] = useState<"shown" | "field" | "code">("shown");
  const [text, setText] = useState("");
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState<{ contact: Contact; answer: CodeSent }>();
  const [sendCode, { isLoading }] = useSendContactCodeMutation();
  const [checkCode] = useCheckContactCodeMutation();
  const dispatch = useAppDispatch();

  const value = user[kind];
  const name = kind === "phone" ? "Mobile number" : "Email address";

  const send = async () => {
    const typed = readContact(kind, text);
    if (typed.error !== undefined) return setError(typed.error);
    const { data, error } = await sendCode(typed.contact);
    if (!data) return setError(errorText(error));
    setSent({ contact: typed.contact, answer: data });
    setStep("code");
  };

  return (
    <div className="flex flex-col gap-4 border-t border-sand pt-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[13px] leading-[1.4] text-umber">{name}</p>
          <p className="text-[15px] leading-[1.5] font-semibold wrap-anywhere">
            {value
              ? showContact(
                  kind === "phone" ? { phone: value } : { email: value },
                )
              : "Not added"}
          </p>
          {value && (
            <p className="flex items-center gap-1 text-[13px] leading-[1.5] font-semibold text-moss [&_svg]:size-4">
              <CheckIcon />
              Verified
            </p>
          )}
        </div>
        {canChange && step === "shown" && (
          <button
            type="button"
            aria-label={`${value ? "Change" : "Add"} ${name.toLowerCase()}`}
            onClick={() => {
              setText("");
              setError(undefined);
              setStep("field");
            }}
            className={`${textButton} text-sm`}
          >
            {value ? "Change" : "Add"}
          </button>
        )}
      </div>

      {step === "field" && (
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (!isLoading) void send();
          }}
          className="login-step flex max-w-[396px] flex-col gap-4"
        >
          <ContactField
            kind={kind}
            value={text}
            error={error}
            onChange={(next) => {
              setText(next);
              setError(undefined);
            }}
          />
          <div className="flex items-center gap-6 text-sm">
            <button
              type="submit"
              disabled={isLoading}
              className={`${mainButton} max-w-[200px]`}
            >
              {isLoading ? "Sending…" : "Get code"}
            </button>
            <button
              type="button"
              onClick={() => setStep("shown")}
              className={textButton}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
      {step === "code" && sent && (
        <div className="max-w-[396px]">
          <CodeForm
            sent={sent.answer}
            to={showContact(sent.contact)}
            button="Verify"
            onChange={() => setStep("field")}
            onCode={async (code) => {
              dispatch(userChanged(await checkCode(code).unwrap()));
              setStep("shown");
            }}
          />
        </div>
      )}
    </div>
  );
}
