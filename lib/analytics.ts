type AnalyticsEvent =
  | "signup_completed"
  | "decision_created"
  | "decision_reviewed"
  | "outcome_recorded"
  | "decision_researched"
  | "dashboard_viewed"
  | "pricing_viewed";

export function track(event: AnalyticsEvent, properties?: Record<string, string | number | boolean>) {
  if (process.env.NODE_ENV === "development") {
    console.info("[analytics]", event, properties ?? {});
  }
  // Production: wire to PostHog, Plausible, or Segment via ANALYTICS_KEY
}
