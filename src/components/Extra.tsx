"use client";

import { catchError } from "next/error";

/** Around parts the page can do without: if one breaks, only that part is missing, not the page. */
export default catchError(() => null);
