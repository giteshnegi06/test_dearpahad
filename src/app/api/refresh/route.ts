import { revalidateTag } from "next/cache";

/**
 * The API calls this after every change in the admin panel, so the next visitor gets new pages. It takes
 * no input and shows nothing, so it needs no password.
 */
export async function POST() {
  revalidateTag("shop", { expire: 0 });
  return Response.json({ refreshed: true });
}
