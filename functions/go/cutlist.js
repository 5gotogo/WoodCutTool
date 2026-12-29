import { appStoreRedirect } from "../lib/app-store.js";

const appStoreUrl = "https://apps.apple.com/us/app/cutlist-plywood-optimizer/id6768171871";

function token(value, fallback) {
  const result = String(value || fallback)
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 30);
  return result || fallback;
}

export function onRequest({ request, env }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, {
      status: 405,
      headers: { Allow: "GET, HEAD" },
    });
  }
  const requestUrl = new URL(request.url);
  const source = token(requestUrl.searchParams.get("source"), "website");
  const placement = token(requestUrl.searchParams.get("placement"), "content");
  const destination = new URL(appStoreUrl);
  destination.searchParams.set("ct", source);
  destination.searchParams.set("mt", "8");

  const providerToken = String(env.APPLE_PROVIDER_TOKEN || "").trim();
  if (/^\d+$/.test(providerToken)) destination.searchParams.set("pt", providerToken);

  // A link check is not a store visit. Keep the same destination for both methods.
  if (request.method === "GET" && request.headers.get("DNT") !== "1") {
    console.log(JSON.stringify({
      type: "app_store_redirect",
      app: "cutlist",
      source,
      placement,
      timestamp: new Date().toISOString(),
    }));
  }

  return appStoreRedirect(request, destination);
}
