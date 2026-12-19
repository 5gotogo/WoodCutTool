// Older store listings can still describe a free tier after the app changes.
export function websiteDescription(description) {
  return description
    .replaceAll("without an account or subscription", "without a separate app account")
    .replaceAll("No account or subscription is required.", "No separate app account is required.")
    .replace("SUBSCRIPTION REQUIRED FOR PRO FEATURES", "SUBSCRIPTION REQUIRED")
    .replace("CutList includes free basic layout generation features. Advanced features including", "CutList requires an active subscription for layout generation and advanced tools including")
    .replace("and additional professional tools require an active Pro subscription.", "and additional professional tools.")
    .replace("Free use includes core scheduling for a limited range. A subscription unlocks", "A subscription is required for scheduling, including")
    .replace("Some features and unlimited use may require an active subscription, which may include a free trial.", "An active subscription is required.")
    .replace("Some advanced tools and unlimited access may require an active subscription, clearly shown before purchase.", "An active subscription is required.")
    .replace("Note: Free users can browse and view inventory. Saving food items requires a Pro subscription.", "FridgeTrack requires an active subscription.")
    .replace("Core features available for free:", "Core features:")
    .replace("Additional features available with an optional subscription:", "Additional features:")
    .replace("You can try MoodLoop Pro free for 7 days, then choose a monthly or yearly subscription if it feels right for you.", "MoodLoop requires an active subscription. Check the app for available plans.");
}
