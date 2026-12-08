import "server-only";

import { headers } from "next/headers";
import { after } from "next/server";

const UMAMI_API_URL = "https://cloud.umami.is/api/send";

export type TrackUmamiEventParams = {
  name: string;
  url: string;
  username: string;
  data?: Record<string, string | number | boolean>;
};

async function sendUmamiEvent({
  websiteId,
  name,
  url,
  username,
  data,
  userAgent,
  hostname,
}: TrackUmamiEventParams & {
  websiteId: string;
  userAgent: string;
  hostname: string;
}): Promise<void> {
  try {
    await fetch(UMAMI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": userAgent,
      },
      body: JSON.stringify({
        type: "event",
        payload: {
          website: websiteId,
          name,
          url,
          hostname,
          data: {
            username,
            ...data,
          },
        },
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // Non-blocking best-effort analytics
  }
}

/**
 * Schedules a non-blocking server-side Umami custom event via Next.js `after()`.
 * Passes `username` (never `userId`) and runs only in production when configured.
 */
export function trackUmamiEvent({
  name,
  url,
  username,
  data,
}: TrackUmamiEventParams): void {
  const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim();
  if (process.env.NODE_ENV !== "production" || !websiteId) {
    return;
  }

  const dispatch = async () => {
    let userAgent = "LumaServer/1.0";
    let hostname = "luma-scripture.app";

    try {
      const reqHeaders = await headers();
      const ua = reqHeaders.get("user-agent")?.trim();
      const host = reqHeaders.get("host")?.trim();
      if (ua) userAgent = ua;
      if (host) hostname = host.split(":")[0] || hostname;
    } catch {
      // Fallback when headers() is unavailable
    }

    await sendUmamiEvent({
      websiteId,
      name,
      url,
      username,
      data,
      userAgent,
      hostname,
    });
  };

  try {
    after(dispatch);
  } catch {
    // Fallback outside Next.js request lifecycle
  }
}
