"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { isMember, openLogin } from "@/data/login";

/** Goes to the account, or opens the login popup for visitors who are not logged in. */
export default function AccountLink(
  props: Omit<ComponentProps<typeof Link>, "href" | "onNavigate">,
) {
  return (
    <Link
      {...props}
      href="/account"
      onNavigate={(event) => {
        if (isMember("yes")) return;
        event.preventDefault();
        openLogin();
      }}
    />
  );
}
