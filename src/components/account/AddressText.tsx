import { type Address } from "@/data/address";
import { showMobile } from "@/data/mobile";

/** An address as it stands on a parcel. */
export default function AddressText({ address }: { address: Address }) {
  const { name, phone, line1, line2, landmark, city, state, pincode } = address;
  return (
    <address className="text-[15px] leading-[1.55] wrap-break-word text-umber not-italic">
      <strong className="text-ink">{name}</strong>
      <br />
      {[line1, line2, landmark].filter(Boolean).join(", ")}
      <br />
      {city}, {state} {pincode}
      <br />
      {showMobile(phone)}
    </address>
  );
}
