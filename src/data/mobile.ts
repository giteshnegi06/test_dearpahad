/** Digits in a login code. */
export const codeLength = 6;

/** The 10 digits of an Indian mobile number, typed with or without +91 or 0 in front. Null if it is not one. */
export function mobileNumber(text: string) {
  const digits = text
    .replace(/[\s()-]/g, "")
    .replace(/^(\+?91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

/** "9876543210" as "+91 98765 43210". */
export const showMobile = (mobile: string) =>
  `+91 ${mobile.slice(0, 5)} ${mobile.slice(5)}`;
