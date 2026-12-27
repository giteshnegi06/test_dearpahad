"use client";

import { useEffect, useRef, useState } from "react";
import { openLogin } from "@/data/login";
import { useCart } from "@/hooks/useCart";
import { useSession } from "@/hooks/useSession";
import { useShop } from "@/hooks/useShop";
import type { Order } from "@/store/types";
import { AccountPageSkeleton } from "../account/AccountSkeleton";
import { mainButton } from "../formStyles";
import Notice from "../Notice";
import CheckoutForm from "./CheckoutForm";
import OrderPlaced from "./OrderPlaced";

/** The page after the cart: who is ordering, then the order itself, then the thanks. */
export default function Checkout() {
  const { status } = useSession();
  const { guestCheckout } = useShop().config;
  const { isReady, items } = useCart();
  const [placed, setPlaced] = useState<Order>();
  const wasAsked = useRef(false);
  const needsLogin = isReady && status === "guest" && !guestCheckout;
  const isEmpty = items.length === 0;

  useEffect(() => {
    if (!needsLogin || isEmpty || wasAsked.current) return;
    wasAsked.current = true;
    openLogin("");
  }, [needsLogin, isEmpty]);

  // Next.js keeps left pages in the background. The next visit is about a new order.
  useEffect(
    () => () => {
      setPlaced(undefined);
      wasAsked.current = false;
    },
    [],
  );

  if (placed) return <OrderPlaced order={placed} />;
  if (!isReady)
    return (
      <main className="page-container py-8 lg:py-14">
        <AccountPageSkeleton />
      </main>
    );
  if (isEmpty)
    return (
      <Notice
        title="Your cart is empty"
        text="Put something from the mountains into it, then come back here."
      />
    );
  if (needsLogin)
    return (
      <Notice
        title="Almost there"
        text="Log in with your mobile number or email, so you can follow your order. Your cart comes along."
      >
        <button
          type="button"
          onClick={() => openLogin("")}
          className={mainButton}
        >
          Log in to order
        </button>
      </Notice>
    );
  return <CheckoutForm items={items} onPlaced={setPlaced} />;
}
