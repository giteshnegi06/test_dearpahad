import type { Metadata } from "next";
import AccountFrame from "@/components/account/AccountFrame";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "My account | Dear Pahad",
  robots: { index: false },
};

/** Who is logged in is known only in the browser, so the pages are the same static file for everyone. */
export default function AccountLayout({ children }: LayoutProps<"/account">) {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <div className="bg-oat">
        <AccountFrame>{children}</AccountFrame>
      </div>
      <Footer />
    </>
  );
}
