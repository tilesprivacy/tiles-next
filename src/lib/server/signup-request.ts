import { env as cloudflare } from "cloudflare:workers"
import { dev } from "$app/env"
import {
  NEWSLETTER_TOKEN_KEY,
  RESEND_API_KEY,
  RESEND_FROM_EMAIL,
  RESEND_PRO_FROM_EMAIL,
  TURNSTILE_SECRET_KEY,
} from "$app/env/private"
import { SITE_ORIGIN } from "#lib/absolute-url"
import { createD1Store } from "#lib/server/d1-store"
import { createEmailGuard } from "#lib/server/email-guard"
import { devTokenKey } from "#lib/server/newsletter-dev"
import { handleSubscribe } from "#lib/server/subscribe"
import { createTurnstileVerifier, TURNSTILE_NEWSLETTER_ACTION } from "#lib/server/turnstile"
import type { RequestHandler } from "@sveltejs/kit"
import { proWaitlistReady } from "./pro-waitlist"

type Purpose = "newsletter" | "pro"
type Guard = ReturnType<typeof createEmailGuard>

function makeGuard(db: D1Database | undefined, purpose: Purpose): Guard {
  return createEmailGuard({
    recipientScope: purpose === "pro" ? "pro" : undefined,
    store: db ? createD1Store(db) : null,
    verifyTurnstile: TURNSTILE_SECRET_KEY
      ? createTurnstileVerifier({
          secret: TURNSTILE_SECRET_KEY,
          action: purpose === "pro" ? "pro_waitlist" : TURNSTILE_NEWSLETTER_ACTION,
          checkHostname: !dev,
        })
      : null,
    production: !dev,
    canonicalOrigin: dev ? null : SITE_ORIGIN,
  })
}

export function signupHandler(purpose: Purpose): RequestHandler {
  const guards = new WeakMap<D1Database, Guard>()
  let memoryGuard: Guard | undefined
  function getGuard(db: D1Database | undefined) {
    if (!db) return (memoryGuard ??= makeGuard(undefined, purpose))
    const guard = guards.get(db) ?? makeGuard(db, purpose)
    guards.set(db, guard)
    return guard
  }

  return async ({ request, url, getClientAddress }) => {
    if (purpose === "pro" && !proWaitlistReady()) {
      return Response.json({ error: "The waitlist is temporarily unavailable. Please try again later." }, {
        status: 503, headers: { "Cache-Control": "no-store" },
      })
    }
    let clientIp = request.headers.get("cf-connecting-ip") ?? ""
    if (!clientIp) {
      try {
        clientIp = getClientAddress()
      } catch {
        clientIp = "unknown"
      }
    }

    const response = await handleSubscribe(request, clientIp, {
      purpose,
      guard: getGuard(cloudflare.DB),
      resendApiKey: RESEND_API_KEY,
      resendFromEmail: purpose === "pro" ? (RESEND_PRO_FROM_EMAIL ?? "hello@tiles.run") : RESEND_FROM_EMAIL,
      tokenKey: NEWSLETTER_TOKEN_KEY ?? (dev ? devTokenKey() : undefined),
      siteOrigin: dev ? url.origin : SITE_ORIGIN,
      debug: dev,
    })
    response.headers.set("Cache-Control", "no-store")
    return response
  }
}
