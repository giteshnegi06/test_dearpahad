import "server-only";
import { connection } from "next/server";
import { type Customer, getCustomer } from "./session";

/** For the account pages: null until someone is logged in and has finished signing up. */
export async function getMember(): Promise<
  (Customer & { name: string }) | null
> {
  await connection();
  const customer = await getCustomer();
  return customer?.name ? { ...customer, name: customer.name } : null;
}
