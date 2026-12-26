import Link from "next/link";
import type { ReactNode } from "react";
import { mainButton } from "./formStyles";

type NoticeProps = { title: string; text: string; children?: ReactNode };

/** Message in place of a page, over the mountains. Children are extra buttons. */
export default function Notice({ title, text, children }: NoticeProps) {
  return (
    <main className="account-empty flex min-h-[max(520px,70svh)] flex-col items-center justify-center gap-4 bg-oat px-5 pt-12 pb-40 text-center">
      <h1 className="font-serif text-[34px] leading-[1.1] font-semibold text-balance text-forest sm:text-[44px]">
        {title}
      </h1>
      <p className="max-w-[420px] text-[15px] leading-[1.6] text-umber">
        {text}
      </p>
      <div className="mt-2 flex w-full max-w-[260px] flex-col gap-3">
        {children}
        <Link href="/shop" className={mainButton}>
          Shop all
        </Link>
      </div>
    </main>
  );
}
