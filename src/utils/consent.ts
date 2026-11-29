import { sendGAEvent } from "@next/third-parties/google";

export const CONSENT_STORAGE_KEY = "analytics_consent";
export const OPEN_CONSENT_EVENT = "open-consent-settings";

export type ConsentChoice = "granted" | "denied";

/**
 * Google Consent Mode v2 default. Runs before the Google tag (`beforeInteractive`), so GA never
 * writes cookies until the visitor accepts. A stored choice is restored on later visits.
 */
export const consentDefaultScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
var choice = null;
try { choice = localStorage.getItem("${CONSENT_STORAGE_KEY}"); } catch (e) {}
gtag("consent", "default", {
    analytics_storage: choice === "granted" ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    wait_for_update: 500
});
`;

export function readConsent(): ConsentChoice | null {
    try {
        const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
        return value === "granted" || value === "denied" ? value : null;
    } catch {
        return null;
    }
}

export function saveConsent(choice: ConsentChoice) {
    try {
        window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
        // Storage can be blocked; the choice still applies to this page view.
    }
    try {
        // sendGAEvent pushes gtag-style `arguments`, which Consent Mode requires.
        sendGAEvent("consent", "update", { analytics_storage: choice });
    } catch {
        // Analytics must never interrupt the page.
    }
}

export function openConsentSettings() {
    window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
