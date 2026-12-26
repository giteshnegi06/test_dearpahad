"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { checkCode, sendCode } from "@/app/account/actions";
import { codeLength, mobileNumber, showMobile } from "@/data/mobile";
import { field, mainButton, textButton } from "./formStyles";

/** Seconds before another code can be sent. */
const pause = 30;

/**
 * Login and signup in one: mobile number, then the code sent to it. Shiprocket Checkout works the same
 * way, so customers use the same number in both places and need no password.
 */
export default function LoginForm({ onDone }: { onDone: () => void }) {
  const [mobile, setMobile] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [testCode, setTestCode] = useState<string>();
  const [error, setError] = useState<string>();
  const [wait, setWait] = useState(0);
  const [busy, start] = useTransition();
  const codeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (wait <= 0) return;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  const send = (text: string) =>
    start(async () => {
      const answer = await sendCode(text).catch(() => ({
        error: "No connection. Please try again.",
        testCode: undefined,
      }));
      setError(answer.error);
      if (answer.error) return;
      setSentTo(mobileNumber(text));
      setTestCode(answer.testCode);
      setCode("");
      setWait(pause);
    });

  const check = (text: string) =>
    start(async () => {
      const answer = await checkCode(text).catch(() => ({
        error: "No connection. Please try again.",
      }));
      if (!answer.error) return onDone();
      setError(answer.error);
      setCode("");
      codeRef.current?.focus();
    });

  const message = (
    <p
      id="login-error"
      role="alert"
      className="text-sm leading-[1.4] font-semibold text-rust empty:hidden"
    >
      {error}
    </p>
  );

  if (!sentTo)
    return (
      <form
        key="mobile"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (!busy) send(mobile);
        }}
        className="login-step flex flex-col gap-4"
      >
        <label className="flex flex-col gap-2 text-sm font-bold text-forest">
          Mobile number
          <span className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center border-r border-taupe pr-3 text-base font-semibold text-ink">
              +91
            </span>
            <input
              type="tel"
              autoComplete="tel-national"
              inputMode="tel"
              value={mobile}
              onChange={(event) => {
                setMobile(event.target.value);
                setError(undefined);
              }}
              placeholder="98765 43210"
              aria-invalid={Boolean(error)}
              aria-describedby="login-error"
              className={`${field} pl-[74px]! font-semibold tracking-[0.04em]`}
            />
          </span>
        </label>
        {message}
        <button type="submit" disabled={busy} className={mainButton}>
          {busy ? "Sending…" : "Get code"}
        </button>
        <p className="text-[13px] leading-[1.5] text-umber">
          New here? The same step creates your account. By continuing, you agree
          to our{" "}
          <Link href="/terms" className={textButton}>
            Terms &amp; Conditions
          </Link>
          .
        </p>
      </form>
    );

  return (
    <form
      key="code"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (!busy) check(code);
      }}
      className="login-step flex flex-col gap-4"
    >
      <p className="text-[15px] leading-[1.5] text-umber">
        Enter the code for{" "}
        <strong className="whitespace-nowrap text-ink">
          {showMobile(sentTo)}
        </strong>{" "}
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            setSentTo(null);
            setError(undefined);
          }}
          className={`${textButton} text-sm`}
        >
          Change
        </button>
      </p>
      {testCode && (
        <p className="rounded-xl bg-[#e8eee3] px-4 py-3 text-sm leading-[1.4] text-forest">
          Test mode, no SMS is sent. Your code: <strong>{testCode}</strong>
        </p>
      )}

      {/* One field over drawn boxes, so that phones can fill in the whole code from the SMS. */}
      <div className="relative">
        <input
          ref={codeRef}
          autoFocus
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          aria-label={`Code, ${codeLength} digits`}
          aria-invalid={Boolean(error)}
          aria-describedby="login-error"
          value={code}
          onChange={(event) => {
            const digits = event.target.value
              .replace(/\D/g, "")
              .slice(0, codeLength);
            setCode(digits);
            setError(undefined);
            if (digits.length === codeLength && !busy) check(digits);
          }}
          className="peer absolute inset-0 z-10 size-full cursor-text text-base opacity-0"
        />
        <div
          aria-hidden
          className="group grid grid-cols-6 gap-2 peer-focus:[&>[data-next]]:border-forest peer-focus:[&>[data-next]]:bg-ivory peer-aria-invalid:[&>span]:border-rust"
        >
          {Array.from({ length: codeLength }, (_, index) => (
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
      {message}
      <button type="submit" disabled={busy} className={mainButton}>
        {busy ? "Please wait…" : "Continue"}
      </button>
      <p className="text-sm text-umber">
        No code?{" "}
        <button
          type="button"
          disabled={busy || wait > 0}
          onClick={() => send(sentTo)}
          className={textButton}
        >
          {wait > 0 ? `Send again in ${wait}s` : "Send again"}
        </button>
      </p>
    </form>
  );
}
