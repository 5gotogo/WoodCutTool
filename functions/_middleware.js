import { html, etag } from "./lib/home-snapshot.js";

function home(request) {
  // Identical, public HTML for all visitors. Never interpolate request data.
  // Pages does not apply _headers to a Function response.
  const headers = {
    "Cache-Control": "public, max-age=60, stale-while-revalidate=240",
    "Content-Type": "text/html; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "Server-Timing": 'wct;desc="home-snapshot"',
    "ETag": etag,
  };
  const match = (request.headers.get("If-None-Match") || "").split(",")
    .some(tag => tag.trim() === "*" || tag.trim().replace(/^W\//, "") === etag.slice(2));
  if (match) return new Response(null, { status: 304, headers });
  return new Response(request.method === "HEAD" ? null : html, { headers });
}

export async function onRequest(context) {
  // _routes.json limits this middleware to the homepage and dynamic endpoints.
  // Static pages use Pages delivery; www redirects at the zone edge.
  const url = new URL(context.request.url);

  if (url.hostname === "www.woodcuttool.com") {
    url.hostname = "woodcuttool.com";
    return Response.redirect(url.toString(), 301);
  }

  if (url.hostname === "woodcuttool.com" && url.pathname === "/" && url.searchParams.get("q") === "{search_term_string}") {
    return new Response("This invalid search template URL is gone.", {
      status: 410,
      headers: {
        "Cache-Control": "public, max-age=86400",
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex"
      }
    });
  }

  const { request, env } = context;
  if (url.hostname === "woodcuttool.com" && url.pathname === "/" &&
      (request.method === "GET" || request.method === "HEAD") &&
      !request.headers.has("Range") && !request.headers.has("If-Match") &&
      !request.headers.has("If-Unmodified-Since") && env?.WCT_STATIC_HOME !== "off") {
    return home(request);
  }
  return context.next();
}
