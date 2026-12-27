"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { loginEvent, openLogin } from "@/data/login";
import { useSession } from "@/hooks/useSession";
import { useAppStore } from "@/store/hooks";
import DetailsForm from "./DetailsForm";
import { CloseIcon } from "../icons";
import LoginForm from "./LoginForm";

type Step = "contact" | "details";

const steps: Record<Step, { title: string; text?: string }> = {
  contact: {
    title: "Login or sign up",
  },
  details: {
    title: "Welcome to dearpahad",
    text: "Tell us who you are, and your account is ready.",
  },
};

/** Login card over the page. openLogin() in data/login.ts opens it from anywhere. */
export default function LoginPopup() {
  const router = useRouter();
  const store = useAppStore();
  const dialogRef = useRef<HTMLDialogElement>(null);
  /** Null until the first opening, so that closed popups cost nothing. */
  const [step, setStep] = useState<Step | null>(null);
  /** Page to go on to afterwards. Empty to stay on this one. */
  const next = useRef("");
  const close = () => dialogRef.current?.close();

  // On touch screens the keyboard would cover half of the card at once.
  const focusField = () => {
    if (dialogRef.current?.open && matchMedia("(pointer: fine)").matches)
      dialogRef.current.querySelector("input")?.focus();
  };

  useEffect(() => {
    const open = (event: Event) => {
      next.current = (event as CustomEvent<string>).detail;
      // Someone may have left before telling their name.
      setStep(store.getState().session.user ? "details" : "contact");
      if (!dialogRef.current?.open) dialogRef.current?.showModal();
      focusField();
    };
    window.addEventListener(loginEvent, open);
    // The Back button changes the page below the popup, so the popup gets out of the way.
    window.addEventListener("popstate", close);
    return () => {
      window.removeEventListener(loginEvent, open);
      window.removeEventListener("popstate", close);
    };
  }, [store]);

  useEffect(focusField, [step]);

  const finish = () => {
    close();
    setStep(null);
    if (next.current) router.push(next.current);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="login-title"
      onClick={(event) => {
        // The dimmed page around the card counts as the dialog itself. Links lead to another page.
        const target = event.target as Element;
        if (target === event.currentTarget || target.closest("a")) close();
      }}
      className="login-popup m-auto max-h-[calc(100dvh-24px)] w-[calc(100%-32px)] max-w-[460px] overflow-x-hidden overflow-y-auto overscroll-contain rounded-3xl bg-ivory text-ink shadow-[0_24px_80px_rgb(27_46_33/0.4)] [scrollbar-width:none]"
    >
      <Suspense>
        <OpenFromAddress />
      </Suspense>
      {step && (
        <>
          <div className="relative aspect-[1672/941] max-h-[34dvh] w-full bg-oat">
            <Image
              src="/images/login/products.webp"
              alt=""
              fill
              loading="eager"
              sizes="460px"
              className="object-cover object-[50%_65%]"
            />
            <div className="absolute inset-x-0 -bottom-px h-1/6 bg-linear-to-t from-ivory to-ivory/0" />
            <button
              type="button"
              aria-label="Close login"
              onClick={close}
              className="absolute top-3 right-3 flex size-10 cursor-pointer items-center justify-center rounded-full bg-ivory/85 text-forest transition-colors hover:bg-forest hover:text-white [&_svg]:size-[18px]"
            >
              <CloseIcon />
            </button>
          </div>
          <div className="flex flex-col gap-5 px-5 pt-3 pb-6 sm:px-8 sm:pb-8">
            <div className="flex flex-col gap-1.5">
              <h2
                id="login-title"
                className="font-serif text-[30px] leading-[1.1] font-semibold text-forest"
              >
                {steps[step].title}
              </h2>
              {steps[step].text && (
                <p className="text-[15px] leading-[1.5] text-umber">
                  {steps[step].text}
                </p>
              )}
            </div>
            {step === "contact" ? (
              <LoginForm
                onDone={(user) => (user.name ? finish() : setStep("details"))}
              />
            ) : (
              <Details onDone={finish} />
            )}
          </div>
        </>
      )}
    </dialog>
  );
}

function Details({ onDone }: { onDone: () => void }) {
  const { user } = useSession();
  return user && <DetailsForm user={user} onDone={onDone} />;
}

/** Links such as "/?login" open the popup, for example from an email. */
function OpenFromAddress() {
  const wanted = useSearchParams().has("login");

  useEffect(() => {
    if (!wanted) return;
    window.history.replaceState(null, "", window.location.pathname);
    openLogin();
  }, [wanted]);

  return null;
}
