import "server-only";
import { randomInt } from "node:crypto";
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

/**
 * Sends nothing: the login form shows the code instead. The code itself is the reference, which stays
 * in an encrypted cookie for ten minutes, see session.ts. Nothing is kept on the server, because a
 * host may answer each request from another one.
 */
const testSender: OtpSender = {
  async send() {
    const code = String(randomInt(10 ** codeLength)).padStart(codeLength, "0");
    return { reference: code, testCode: code };
  },
  async check(reference, code) {
    return reference === code ? "right" : "wrong";
  },
};

/**
 * TODO: put the real service here. Shiprocket's public API documentation has no login for custom
 * websites, so this waits for their answer about "fastrr Login", or for an SMS service.
 *
 * Until then testSender runs on the live site too: anyone can log in with any number. That is safe only
 * because names, addresses and orders are not kept on the server, so there is nothing of anyone else to
 * see. Replace it BEFORE customers or orders go into a database.
 */
export const otpSender: OtpSender = testSender;

export const isTestLogin = otpSender === testSender;
