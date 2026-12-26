import "server-only";
import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from "node:crypto";
import { cookies } from "next/headers";
import { memberCookie } from "@/data/login";
import type { Address } from "@/data/orders";

/**
 * Login state lives in encrypted cookies that scripts in the browser cannot read.
 * TODO: keep customers in a database. Until then name, email and address are lost when someone logs out.
 */

export type Customer = {
  /** 10 digits. Also what Shiprocket Checkout knows a customer by, so orders can be matched to it. */
  mobile: string;
  name?: string;
  email?: string;
  address?: Address;
};

/** A code was sent and not entered yet. */
type PendingLogin = { mobile: string; reference: string };

type Contents = { account: Customer; login: PendingLogin };

const seconds = { account: 60 * 60 * 24 * 30, login: 60 * 10 };
const cookieName = (kind: keyof Contents) => `dearpahad-${kind}`;

/** Without its secret the site cannot log anyone in. */
export const hasSecret = () => (process.env.SESSION_SECRET ?? "").length >= 32;

function key() {
  if (!hasSecret())
    throw new Error("SESSION_SECRET is missing or shorter than 32 characters");
  return createHash("sha256").update(process.env.SESSION_SECRET!).digest();
}

async function write<Kind extends keyof Contents>(
  kind: Kind,
  value: Contents[Kind],
) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  // Ties the text to its cookie, so that one kind cannot be passed off as the other.
  cipher.setAAD(Buffer.from(kind));
  const text = JSON.stringify({
    value,
    until: Date.now() + seconds[kind] * 1000,
  });
  const sealed = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);

  (await cookies()).set(
    cookieName(kind),
    Buffer.concat([iv, cipher.getAuthTag(), sealed]).toString("base64url"),
    {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: seconds[kind],
    },
  );
}

/** Null if the cookie is missing, too old or was changed. */
async function read<Kind extends keyof Contents>(
  kind: Kind,
): Promise<Contents[Kind] | null> {
  const saved = (await cookies()).get(cookieName(kind))?.value;
  if (!saved || !hasSecret()) return null;
  try {
    const bytes = Buffer.from(saved, "base64url");
    const decipher = createDecipheriv(
      "aes-256-gcm",
      key(),
      bytes.subarray(0, 12),
      { authTagLength: 16 },
    );
    decipher.setAAD(Buffer.from(kind));
    decipher.setAuthTag(bytes.subarray(12, 28));
    const text =
      decipher.update(bytes.subarray(28), undefined, "utf8") +
      decipher.final("utf8");
    const { value, until } = JSON.parse(text);
    return until > Date.now() ? value : null;
  } catch {
    return null;
  }
}

const forget = async (kind: keyof Contents) =>
  (await cookies()).delete(cookieName(kind));

export const getCustomer = () => read("account");

export async function saveCustomer(customer: Customer) {
  await write("account", customer);
  (await cookies()).set(memberCookie, customer.name ? "yes" : "new", {
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: seconds.account,
  });
}

export async function forgetCustomer() {
  await forget("account");
  (await cookies()).delete(memberCookie);
}

export const getPendingLogin = () => read("login");
export const savePendingLogin = (login: PendingLogin) => write("login", login);
export const forgetPendingLogin = () => forget("login");
