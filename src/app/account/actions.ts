"use server";

import { redirect } from "next/navigation";
import { codeLength, mobileNumber } from "@/data/mobile";
import { type Address, states } from "@/data/orders";
import { otpSender } from "@/server/otp";
import {
  forgetCustomer,
  forgetPendingLogin,
  getCustomer,
  getPendingLogin,
  hasSecret,
  saveCustomer,
  savePendingLogin,
} from "@/server/session";

/** What a form shows after it was sent. Without an error it worked. */
export type Answer = { error?: string; testCode?: string };

/** What was typed in one field of a form. */
const text = (form: FormData, field: string, longest: number) =>
  String(form.get(field) ?? "")
    .trim()
    .slice(0, longest);

const tryAgain = "Something went wrong. Please try again.";

export async function sendCode(typed: string): Promise<Answer> {
  const mobile = mobileNumber(String(typed));
  if (!mobile) return { error: "Enter a valid 10-digit mobile number." };
  if (!hasSecret()) {
    console.error("Login needs SESSION_SECRET, at least 32 characters");
    return { error: "Login is not open yet. Please come back soon." };
  }

  try {
    const sent = await otpSender.send(mobile);
    if ("wait" in sent)
      return { error: `Please wait ${sent.wait} seconds for a new code.` };
    await savePendingLogin({ mobile, reference: sent.reference });
    return { testCode: sent.testCode };
  } catch (error) {
    console.error("Login code not sent", error);
    return { error: tryAgain };
  }
}

/** Logs in, or signs up: a mobile number that is new here simply becomes a customer. */
export async function checkCode(typed: string): Promise<Answer> {
  const code = String(typed);
  const pending = await getPendingLogin();
  if (!pending)
    return { error: "This code has expired. Please ask for a new one." };
  if (!new RegExp(`^\\d{${codeLength}}$`).test(code))
    return { error: `Enter all ${codeLength} digits.` };

  try {
    const result = await otpSender.check(pending.reference, code);
    if (result === "wrong")
      return { error: "That code is not right. Please check it." };
    if (result === "expired")
      return { error: "This code has expired. Please ask for a new one." };
  } catch (error) {
    console.error("Login code not checked", error);
    return { error: tryAgain };
  }

  await saveCustomer({ mobile: pending.mobile });
  await forgetPendingLogin();
  return {};
}

export async function saveDetails(form: FormData): Promise<Answer> {
  const customer = await getCustomer();
  if (!customer) {
    await forgetCustomer();
    return { error: "Please log in again." };
  }

  const name = text(form, "name", 80);
  const email = text(form, "email", 255);
  if (!name) return { error: "Enter your name." };
  if (
    email &&
    (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
  )
    return { error: "Enter a valid email address, or leave it empty." };

  await saveCustomer({ ...customer, name, email: email || undefined });
  return {};
}

export async function saveAddress(form: FormData): Promise<Answer> {
  const customer = await getCustomer();
  if (!customer) return { error: "Please log in again." };

  const label = text(form, "label", 10);
  const address: Address = {
    label: label === "Work" || label === "Other" ? label : "Home",
    name: text(form, "name", 80),
    line1: text(form, "line1", 120),
    line2: text(form, "line2", 120) || undefined,
    city: text(form, "city", 60),
    state: text(form, "state", 60),
    pincode: text(form, "pincode", 6),
  };
  if (!address.name) return { error: "Enter the full name." };
  if (!/^[1-9]\d{5}$/.test(address.pincode))
    return { error: "Enter a valid 6-digit PIN code." };
  if (!address.line1) return { error: "Enter the house number and street." };
  if (!address.city) return { error: "Enter the city." };
  if (!states.includes(address.state)) return { error: "Choose the state." };

  await saveCustomer({ ...customer, address });
  return {};
}

export async function removeAddress() {
  const customer = await getCustomer();
  if (customer) await saveCustomer({ ...customer, address: undefined });
}

export async function logOut() {
  await forgetCustomer();
  redirect("/");
}
