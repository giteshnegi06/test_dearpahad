"use client";

import { formatPrice } from "@/data/price";
import { useShop } from "@/hooks/useShop";
import { TruckIcon } from "./icons";

/** Top line of every page. The messages pass through one at a time, see globals.css. */
export default function AnnouncementBar() {
  const { freeShippingFrom } = useShop().config;
  const messages = [
    {
      text: `Free shipping on orders of ${formatPrice(freeShippingFrom)} and above`,
      icon: <TruckIcon />,
    },
    { text: "Directly sourced from the Himalayas" },
    { text: "A little closer to home" },
  ];

  return (
    <ul className="announcements grid overflow-hidden bg-forest py-2.5 text-[11px] leading-4 font-semibold whitespace-nowrap text-white sm:text-[13px]">
      {messages.map(({ text, icon }) => (
        <li
          key={text}
          className="flex items-center justify-center gap-2 [grid-area:1/1] [&_svg]:size-4 [&_svg]:shrink-0 sm:[&_svg]:size-[18px] sm:[&_svg]:-my-px"
        >
          {icon}
          {text}
        </li>
      ))}
    </ul>
  );
}
