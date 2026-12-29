import { NextResponse } from "next/server";
import { CV_URL } from "@/constants/site";

const CACHE_SECONDS = 3600;
const STALE_SECONDS = 86_400;
const UPSTREAM_TIMEOUT_MS = 10_000;

/** Proxies the PDF server-side so it can be streamed same-origin. */
export const GET = async () => {
  const upstream = await fetch(CV_URL, {
    cache: "no-store",
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  }).catch(() => null);

  // Drive answers quota and warning pages as HTML with a 200.
  const isHtml = upstream?.headers.get("content-type")?.includes("text/html");

  if (!upstream?.ok || !upstream.body || isHtml) {
    return new NextResponse("Failed to fetch CV", { status: 502 });
  }

  const headers = new Headers({
    "Content-Type": "application/pdf",
    "Cache-Control": `public, max-age=0, s-maxage=${CACHE_SECONDS}, stale-while-revalidate=${STALE_SECONDS}`,
  });
  const contentLength = upstream.headers.get("content-length");

  if (contentLength) headers.set("Content-Length", contentLength);

  return new NextResponse(upstream.body, { headers });
};
