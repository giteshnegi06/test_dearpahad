import { mobileNumber, showMobile } from "@/data/mobile";
import type { Contact } from "@/store/types";
import { field } from "../formStyles";

export type ContactKind = "phone" | "email";

/** What was typed, as the API takes it, or what is wrong with it. */
export function readContact(
  kind: ContactKind,
  text: string,
): { contact: Contact; error?: undefined } | { error: string } {
  if (kind === "phone") {
    const phone = mobileNumber(text);
    return phone
      ? { contact: { phone } }
      : { error: "Enter a valid 10-digit mobile number." };
  }
  const email = text.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
    ? { contact: { email } }
    : { error: "Enter a valid email address." };
}

export const showContact = (contact: Contact) =>
  "phone" in contact ? showMobile(contact.phone) : contact.email;

type ContactFieldProps = {
  kind: ContactKind;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  isOptional?: boolean;
};

/** Field for a mobile number or an email address, with its label and error. */
export default function ContactField({
  kind,
  value,
  onChange,
  error,
  isOptional,
}: ContactFieldProps) {
  const errorId = `${kind}-error`;
  const shared = {
    value,
    "aria-invalid": Boolean(error),
    "aria-describedby": errorId,
    onChange: (event: { target: HTMLInputElement }) =>
      onChange(event.target.value),
  };

  return (
    <div className="flex flex-col gap-3">
      <label className="flex flex-col gap-2 text-sm font-bold text-forest">
        <span>
          {kind === "phone" ? "Mobile number" : "Email address"}
          {isOptional && (
            <span className="font-medium text-umber"> (optional)</span>
          )}
        </span>
        {kind === "phone" ? (
          <span className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center border-r border-taupe pr-3 text-base font-semibold text-ink">
              +91
            </span>
            <input
              {...shared}
              key="phone"
              type="tel"
              autoComplete="tel-national"
              inputMode="tel"
              placeholder="98765 43210"
              className={`${field} pl-[74px]! font-semibold tracking-[0.04em]`}
            />
          </span>
        ) : (
          <input
            {...shared}
            key="email"
            type="email"
            autoComplete="email"
            maxLength={120}
            placeholder="you@example.com"
            className={`${field} font-medium`}
          />
        )}
      </label>
      <p
        id={errorId}
        role="alert"
        className="text-sm leading-[1.4] font-semibold text-rust empty:hidden"
      >
        {error}
      </p>
    </div>
  );
}
