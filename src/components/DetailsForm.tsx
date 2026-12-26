"use client";

import { useActionState } from "react";
import { type Answer, saveDetails } from "@/app/account/actions";
import { showMobile } from "@/data/mobile";
import { field, mainButton } from "./formStyles";

const label = "flex flex-col gap-2 text-sm font-bold text-forest";

type DetailsFormProps = {
  button: string;
  name?: string;
  email?: string;
  /** Set on the profile page, which also shows the number and has room for two columns. */
  mobile?: string;
  onDone?: () => void;
};

/** Name and email of the customer: the last step of signing up, and later on the profile page. */
export default function DetailsForm({
  button,
  name,
  email,
  mobile,
  onDone,
}: DetailsFormProps) {
  const [answer, save, busy] = useActionState(
    async (_: Answer | null, form: FormData) => {
      const result = await saveDetails(form);
      if (!result.error) onDone?.();
      return {
        ...result,
        // React empties the fields after sending, so what was typed goes back into them.
        name: String(form.get("name")),
        email: String(form.get("email")),
      };
    },
    null,
  );

  return (
    <form
      action={save}
      noValidate
      className={`login-step grid gap-4 ${mobile ? "sm:grid-cols-2" : ""}`}
    >
      <label className={label}>
        Name
        <input
          name="name"
          type="text"
          autoComplete="name"
          maxLength={80}
          defaultValue={answer?.name ?? name}
          className={`${field} font-medium`}
        />
      </label>
      <label className={label}>
        <span>
          Email <span className="font-medium text-umber">(optional)</span>
        </span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={answer?.email ?? email}
          className={`${field} font-medium`}
        />
      </label>
      {mobile && (
        <label className={label}>
          <span>
            Mobile <span className="font-medium text-umber">(your login)</span>
          </span>
          <input
            type="text"
            readOnly
            value={showMobile(mobile)}
            className={`${field} cursor-default bg-oat! font-medium text-umber! focus:border-taupe`}
          />
        </label>
      )}
      <div
        className={`flex flex-col gap-3 ${mobile ? "sm:col-span-2 sm:flex-row sm:items-center sm:gap-5" : ""}`}
      >
        <p
          role="alert"
          className="text-sm leading-[1.4] font-semibold text-rust empty:hidden sm:order-1"
        >
          {answer?.error}
        </p>
        <button
          type="submit"
          disabled={busy}
          className={`${mainButton} ${mobile ? "max-w-[200px]" : ""}`}
        >
          {busy ? "Saving…" : button}
        </button>
        {mobile && (
          <p
            role="status"
            className="text-sm leading-[1.4] font-semibold text-forest empty:hidden"
          >
            {answer && !answer.error && !busy && "Saved."}
          </p>
        )}
      </div>
    </form>
  );
}
