/**
 * Readable by scripts, unlike the login itself, and only a hint for them: "new" while someone still has
 * to enter a name, "yes" after that. The server never trusts it.
 */
export const memberCookie = "dearpahad-member";

export const isMember = (state: "new" | "yes") =>
  document.cookie.split("; ").includes(`${memberCookie}=${state}`);

export const loginEvent = "dearpahad-open-login";

/** Opens the login popup, which is part of every page. */
export const openLogin = () => window.dispatchEvent(new Event(loginEvent));
