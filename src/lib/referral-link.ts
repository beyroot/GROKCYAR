/** URL param carrying a referral code, e.g. https://mycryptoyar.grok.me/?ref=CY7K2M */
export const REF_PARAM = "ref";
/** Where an incoming ?ref= code is remembered until the user applies it. */
export const REF_STORAGE_KEY = "cy.ref.incoming";

/** Client-only: remember an incoming ?ref= code so the referral screen can prefill it. */
export function captureIncomingRef() {
  if (typeof window === "undefined") return;
  try {
    const code = new URLSearchParams(window.location.search).get(REF_PARAM);
    if (code && /^[A-Za-z0-9]{4,16}$/.test(code)) localStorage.setItem(REF_STORAGE_KEY, code.toUpperCase());
  } catch {
    /* ignore */
  }
}
