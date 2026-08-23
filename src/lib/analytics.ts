export type AnalyticsEvent =
  | "consultation_click"
  | "contact_form_submit"
  | "phone_click"
  | "whatsapp_click"
  | "email_click"
  | "service_cta_click"
  | "learning_video_play"
  | "learning_manual_download";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(event: AnalyticsEvent, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
}
