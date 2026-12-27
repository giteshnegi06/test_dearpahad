import { careEmail } from "@/data/contact";
import type { ShopConfig } from "@/data/products";

/** How to reach us. The full details come from "Customer care" in the settings of the admin panel. */
export default function CareContact({
  care,
}: {
  care: ShopConfig["customerCare"];
}) {
  if (!care)
    return (
      <>
        <p>
          Email <a href={`mailto:${careEmail}`}>{careEmail}</a>
        </p>
        <p>
          Our phone number, business address and grievance officer will be listed
          here before we start taking online orders.
        </p>
      </>
    );
  return (
    <p>
      {care.businessName}, {care.address}
      <br />
      Email <a href={`mailto:${care.email}`}>{care.email}</a>, phone{" "}
      <a href={`tel:${care.phone.replace(/\s/g, "")}`}>{care.phone}</a>
      <br />
      Grievance officer: {care.grievanceOfficer}
    </p>
  );
}
