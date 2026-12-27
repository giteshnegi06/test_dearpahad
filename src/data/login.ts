/**
 * Says that this browser has probably a login, so visitors without one need not ask the API. It holds no
 * secret and nothing trusts it. It lasts as long as the login itself, which is kept in a cookie that
 * scripts cannot read.
 */
const hint = "dearpahad-member";
const sevenDays = 7 * 86_400;

export const hasLoginHint = () =>
  document.cookie.split("; ").some((cookie) => cookie.startsWith(`${hint}=`));

export const setLoginHint = (loggedIn: boolean) => {
  document.cookie = `${hint}=yes; path=/; max-age=${loggedIn ? sevenDays : 0}; samesite=lax`;
};

export const loginEvent = "dearpahad-open-login";

/** Opens the login popup, which is part of every page. Afterwards the visitor goes on to `next`. */
export const openLogin = (next = "/account") =>
  window.dispatchEvent(new CustomEvent(loginEvent, { detail: next }));
