"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { openLogin } from "@/data/login";
import { useSession } from "@/hooks/useSession";

/** Goes to the account, or opens the login popup for visitors who are not logged in. */
export default function AccountLink(
  props: Omit<ComponentProps<typeof Link>, "href" | "onNavigate">,
) {
  const { status, isMember } = useSession();

  return (
    <Link
      {...props}
      href="/account"
      onNavigate={(event) => {
        // While that is not known yet, the account page itself finds out.
        if (isMember || status === "loading") return;
        event.preventDefault();
        openLogin();
      }}
    />
  );
}
