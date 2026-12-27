"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { openLogin } from "@/data/login";
import { showMobile } from "@/data/mobile";
import { useSession } from "@/hooks/useSession";
import { mainButton } from "../formStyles";
import Notice from "../Notice";
import AccountNav from "./AccountNav";
import AccountSkeleton from "./AccountSkeleton";

/** The account menu with the opened page. Visitors get the login over it and stay on the page they wanted. */
export default function AccountFrame({ children }: { children: ReactNode }) {
  const { status, user, isMember } = useSession();

  const wasMember = useRef(false);

  // Only on arriving: whoever has just logged out is on the way to the home page.
  useEffect(() => {
    if (isMember) wasMember.current = true;
    else if (status !== "loading" && !wasMember.current) openLogin("");
  }, [isMember, status]);

  if (status === "loading")
    return (
      <main>
        <AccountSkeleton />
      </main>
    );
  if (!isMember || !user)
    return (
      <Notice
        title="Log in to your account"
        text="Your orders, addresses and saved products are waiting there."
      >
        <button
          type="button"
          onClick={() => openLogin("")}
          className={mainButton}
        >
          Log in
        </button>
      </Notice>
    );

  return (
    <main className="page-container grid items-start gap-6 py-6 sm:py-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8 lg:py-14 xl:grid-cols-[300px_minmax(0,1fr)]">
      <AccountNav
        name={user.name}
        contact={user.phone ? showMobile(user.phone) : (user.email ?? "")}
      />
      <div className="min-w-0 lg:min-h-[560px]">{children}</div>
    </main>
  );
}
