import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountTitle } from "@/components/AccountParts";
import { AccountPageSkeleton } from "@/components/AccountSkeleton";
import AddressCard from "@/components/AddressCard";
import DetailsForm from "@/components/DetailsForm";
import { getMember } from "@/server/customer";

export const metadata: Metadata = { title: "My profile | Dear Pahad" };

export default function ProfilePage() {
  return (
    <Suspense fallback={<AccountPageSkeleton />}>
      <Profile />
    </Suspense>
  );
}

async function Profile() {
  const customer = await getMember();
  if (!customer) return null;

  return (
    <div className="flex flex-col gap-6">
      <AccountTitle>My profile</AccountTitle>
      <section
        aria-labelledby="personal-title"
        className="flex flex-col gap-5 rounded-3xl bg-ivory p-5 sm:p-7"
      >
        <h2
          id="personal-title"
          className="font-serif text-2xl leading-[1.2] font-semibold text-forest"
        >
          Personal information
        </h2>
        <DetailsForm
          button="Save"
          name={customer.name}
          email={customer.email}
          mobile={customer.mobile}
        />
      </section>
      <AddressCard name={customer.name} address={customer.address} />
    </div>
  );
}
