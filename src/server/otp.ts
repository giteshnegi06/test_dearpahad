import "server-only";
import { randomInt, randomUUID } from "node:crypto";
import { codeLength } from "@/data/mobile";

/** Service that sends login codes by SMS or WhatsApp and checks them. */
type OtpSender = {
  /** Returns what `check` needs to find this code again, or the seconds to wait before the next code. */
  send(
    mobile: string,
  ): Promise<{ reference: string; testCode?: string } | { wait: number }>;
  /** The service itself has to limit the number of tries per code. */
  check(
    reference: string,
    code: string,
  ): Promise<"right" | "wrong" | "expired">;
};

const validFor = 10 * 60_000;
const pause = 30_000;
const maxTries = 5;

type SentCode = { mobile: string; code: string; sentAt: number; tries: number };
// On globalThis, because the dev server loads this file again after every change.
const store = globalThis as { sentCodes?: Map<string, SentCode> };
const sentCodes = (store.sentCodes ??= new Map<string, SentCode>());

/** Sends nothing: the login form shows the code instead. Only for trying out the login. */
const testSender: OtpSender = {
  async send(mobile) {
    const now = Date.now();
    for (const [reference, sent] of sentCodes) {
      if (sent.mobile === mobile && now - sent.sentAt < pause)
        return { wait: Math.ceil((sent.sentAt + pause - now) / 1000) };
      // A new code replaces the old one.
      if (sent.mobile === mobile || now - sent.sentAt > validFor)
        sentCodes.delete(reference);
    }
    const reference = randomUUID();
    const code = String(randomInt(10 ** codeLength)).padStart(codeLength, "0");
    sentCodes.set(reference, { mobile, code, sentAt: now, tries: 0 });
    return { reference, testCode: code };
  },

  async check(reference, code) {
    const sent = sentCodes.get(reference);
    if (!sent || Date.now() - sent.sentAt > validFor || sent.tries >= maxTries)
      return "expired";
    sent.tries += 1;
    if (sent.code !== code) return sent.tries < maxTries ? "wrong" : "expired";
    sentCodes.delete(reference);
    return "right";
  },
};

/**
 * TODO: put the real service here. Shiprocket's public API documentation has no login for custom
 * websites, so this waits for their answer about "fastrr Login", or for an SMS service.
 * The live site must never use testSender: anyone could log in with any number.
 */
export const otpSender: OtpSender | null =
  process.env.NODE_ENV === "development" ? testSender : null;
