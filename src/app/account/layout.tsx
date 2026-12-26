import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { type ReactNode, Suspense } from "react";
import AccountNav from "@/components/AccountNav";
import AccountSkeleton from "@/components/AccountSkeleton";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getCustomer } from "@/server/session";

export const metadata: Metadata = {
  title: "My account | Dear Pahad",
  robots: { index: false },
};

export default function AccountLayout({ children }: LayoutProps<"/account">) {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main className="bg-oat">
        {/* Who is logged in is known only when the page is opened. */}
        <Suspense fallback={<AccountSkeleton />}>
          <Frame>{children}</Frame>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

/** The menu with the opened page. Each page checks the login again by itself. */
async function Frame({ children }: { children: ReactNode }) {
  // The age of the login is compared with the current time, so this never runs ahead of a visit.
  await connection();
  const customer = await getCustomer();

  // The login popup opens over the home page, at the step that is missing.
  if (!customer?.name) redirect("/?login");

  return (
    <div className="page-container grid items-start gap-6 py-6 sm:py-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8 lg:py-14 xl:grid-cols-[300px_minmax(0,1fr)]">
      <AccountNav name={customer.name} mobile={customer.mobile} />
      <div className="min-w-0 lg:min-h-[560px]">{children}</div>
    </div>
  );
}
