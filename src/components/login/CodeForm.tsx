"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { errorText } from "@/store/api/api";
import { useSendCodeAgainMutation } from "@/store/api/auth";
import type { CodeSent } from "@/store/types";
import { mainButton, textButton } from "../formStyles";

type CodeFormProps = {
  /** Answer of the API to the first code. */
  sent: CodeSent;
  /** Mobile number or email address, ready to show. */
  to: string;
  button?: string;
  /** Has to throw the error of the API if the code is wrong. */
  onCode: (code: { verificationId: string; otp: string }) => Promise<unknown>;
  /** Back to the field for the mobile number or email address. */
  onChange: () => void;
  children?: ReactNode;
};

/** Field for the code that was sent to a mobile number or an email address. */
export default function CodeForm({
  sent: first,
  to,
  button = "Continue",
  onCode,
  onChange,
  children,
}: CodeFormProps) {
  const [sent, setSent] = useState(first);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string>();
  const [wait, setWait] = useState(first.resendInSeconds);
  const [busy, setBusy] = useState(false);
  const [sendAgain, { isLoading: isSending }] = useSendCodeAgainMutation();
  const codeRef = useRef<HTMLInputElement>(null);
  const { otpLength, testCode, verificationId } = sent;

  useEffect(() => {
    if (wait <= 0) return;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  const check = async (otp: string) => {
    if (busy) return;
    if (otp.length < otpLength)
      return setError(`Enter all ${otpLength} digits of the code.`);
    setBusy(true);
    try {
      await onCode({ verificationId, otp });
    } catch (failure) {
      setError(errorText(failure));
      setCode("");
      codeRef.current?.focus();
    }
    setBusy(false);
  };

  const resend = async () => {
    const { data, error } = await sendAgain({ verificationId });
    setError(error && errorText(error));
    if (!data) return;
    setSent(data);
    setCode("");
    setWait(data.resendInSeconds);
    codeRef.current?.focus();
  };

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void check(code);
      }}
      className="login-step flex flex-col gap-4"
    >
      <p className="text-[15px] leading-[1.5] text-umber">
        Enter the code for{" "}
        <strong className="wrap-anywhere text-ink">{to}</strong>{" "}
        <button
          type="button"
          disabled={busy}
          onClick={onChange}
          className={`${textButton} text-sm`}
        >
          Change
        </button>
      </p>
      {testCode && (
        <p className="rounded-xl bg-[#e8eee3] px-4 py-3 text-sm leading-[1.4] text-forest">
          Test mode, no message is sent. Your code: <strong>{testCode}</strong>
        </p>
      )}

      {/* One field over drawn boxes, so that phones can fill in the whole code from the message. */}
      <div className="relative max-w-[396px]">
        <input
          ref={codeRef}
          autoFocus
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          aria-label={`Code, ${otpLength} digits`}
          aria-invalid={Boolean(error)}
          aria-describedby="code-error"
          value={code}
          onChange={(event) => {
            const digits = event.target.value
              .replace(/\D/g, "")
              .slice(0, otpLength);
            setCode(digits);
            setError(undefined);
            if (digits.length === otpLength && digits !== code)
              void check(digits);
          }}
          className="peer absolute inset-0 z-10 size-full cursor-text text-base opacity-0"
        />
        <div
          aria-hidden
          className="grid auto-cols-fr grid-flow-col gap-2 peer-focus:[&>[data-next]]:border-forest peer-focus:[&>[data-next]]:bg-ivory peer-aria-invalid:[&>span]:border-rust"
        >
          {Array.from({ length: otpLength }, (_, index) => (
            <span
              key={index}
              data-next={index === code.length || undefined}
              className="flex h-13 items-center justify-center rounded-xl border-[1.5px] border-taupe bg-linen text-xl font-bold text-ink transition-colors"
            >
              {code[index]}
            </span>
          ))}
        </div>
      </div>
      <p
        id="code-error"
        role="alert"
        className="text-sm leading-[1.4] font-semibold text-rust empty:hidden"
      >
        {error}
      </p>
      <button type="submit" disabled={busy} className={mainButton}>
        {busy ? "Please wait…" : button}
      </button>
      <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm text-umber">
        <p>
          No code?{" "}
          <button
            type="button"
            disabled={busy || isSending || wait > 0}
            onClick={() => void resend()}
            className={textButton}
          >
            {wait > 0 ? `Send again in ${wait}s` : "Send again"}
          </button>
        </p>
        {children}
      </div>
    </form>
  );
}
