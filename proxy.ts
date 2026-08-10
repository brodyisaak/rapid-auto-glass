import { NextResponse, type NextRequest } from "next/server";
import { isKnownPublicRoute } from "@/config/routes";

const gonePaths = new Set([
  "/franchise-opportunity",
  "/our-services/flat-glass-and-mirror-installations",
  "/residential-commercial-services",
]);

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (gonePaths.has(path)) {
    return new NextResponse(
      "<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><meta name=\"robots\" content=\"noindex,follow\"><title>Page removed | Rapid Auto Glass</title><body><main><h1>This page is no longer available</h1><p>Choose a current vehicle-glass service or contact Rapid Auto Glass.</p><p><a href=\"/services\">View current services</a> · <a href=\"/contact\">Contact the shop</a></p></main></body></html>",
      { status: 410, headers: { "content-type": "text/html; charset=utf-8" } },
    );
  }

  const generated = new Set(["/robots.txt", "/sitemap.xml", "/manifest.webmanifest", "/icon.svg", "/api/health"]);
  if (isKnownPublicRoute(path) || generated.has(path)) return NextResponse.next();

  return new NextResponse(
    "<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><meta name=\"robots\" content=\"noindex,follow\"><title>Page not found | Rapid Auto Glass</title><body><main><h1>That page is not available</h1><p>Choose a current vehicle-glass service or return home.</p><p><a href=\"/services\">View current services</a> · <a href=\"/\">Return home</a></p></main></body></html>",
    { status: 404, headers: { "content-type": "text/html; charset=utf-8" } },
  );
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
