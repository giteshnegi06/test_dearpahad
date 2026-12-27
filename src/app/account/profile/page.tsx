import type { Metadata } from "next";
import Profile from "@/components/account/Profile";

export const metadata: Metadata = { title: "My profile | Dear Pahad" };

export default function ProfilePage() {
  return <Profile />;
}
