import { createRateLimiter } from "./signup-rate-limit";
import { createResendContactStore } from "./resend-contacts";
import { registerEmail } from "./register-email";
import { OUTCOME_COPY, type ServerStatus } from "../signup-outcome";
import { signupResultPath } from "../signup-result-paths";

const allow = createRateLimiter();

const HTTP_STATUS: Record<ServerStatus, number> = {
  success: 200,
  empty: 400,
  invalid: 400,
  unsubscribed: 409,
  rate_limited: 429,
  unavailable: 503,
  rejected: 400,
  error: 502,
};

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

/** A form posted from another site must not subscribe someone behind their back. */
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

async function readFields(request: Request, isJson: boolean) {
  try {
    if (isJson) {
      const body = (await request.json()) as Record<string, unknown> | null;
      return { email: body?.email, trap: body?.website };
    }
    const form = await request.formData();
    return { email: form.get("email"), trap: form.get("website") };
  } catch {
    return null;
  }
}

export async function handleWaitlistPost(request: Request): Promise<Response> {
  const isJson = (request.headers.get("content-type") ?? "").includes("application/json");

  let status: ServerStatus;
  if (!sameOrigin(request)) {
    status = "rejected";
  } else {
    const fields = await readFields(request, isJson);
    if (!fields) status = "rejected";
    else if (!allow(clientKey(request))) status = "rate_limited";
    else {
      try {
        status = await registerEmail(fields, createResendContactStore());
      } catch {
        status = "error";
      }
    }
  }

  if (status === "error" || status === "unavailable") {
    // Visible in the hosting logs; never includes the address.
    console.warn(`[waitlist] signup not recorded: ${status}`);
  }

  const headers = new Headers({ "Cache-Control": "no-store" });
  if (status === "rate_limited") headers.set("Retry-After", "60");

  if (!isJson) {
    // Without JavaScript the browser follows this redirect to a page that
    // explains the outcome. The address never goes into the URL.
    headers.set("Location", new URL(signupResultPath(status), request.url).href);
    return new Response(null, { status: 303, headers });
  }

  return Response.json(
    { status, ...OUTCOME_COPY[status] },
    { status: HTTP_STATUS[status], headers },
  );
}
