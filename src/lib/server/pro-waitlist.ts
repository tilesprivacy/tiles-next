import { dev } from "$app/env"
import { env as cloudflare } from "cloudflare:workers"
import {
  NEWSLETTER_TOKEN_KEY,
  RESEND_API_KEY,
  RESEND_PRO_WAITLIST_SEGMENT_ID,
  RESEND_PRO_UPDATES_TOPIC_ID,
  RESEND_SEGMENT_ID,
  TURNSTILE_SECRET_KEY,
} from "$app/env/private"
import { PUBLIC_TURNSTILE_SITE_KEY } from "$app/env/public"
import { Resend } from "resend"
import { isAlreadyExists, withTimeout } from "./resend"

export function proWaitlistReady() {
  return Boolean(
    RESEND_API_KEY && RESEND_PRO_WAITLIST_SEGMENT_ID && RESEND_PRO_UPDATES_TOPIC_ID &&
    RESEND_PRO_WAITLIST_SEGMENT_ID !== RESEND_SEGMENT_ID &&
    (dev || (NEWSLETTER_TOKEN_KEY && TURNSTILE_SECRET_KEY && PUBLIC_TURNSTILE_SITE_KEY && cloudflare.DB))
  )
}

export async function confirmProWaitlist(email: string): Promise<"joined" | "unsubscribed" | "error"> {
  const segmentId = RESEND_PRO_WAITLIST_SEGMENT_ID
  const topicId = RESEND_PRO_UPDATES_TOPIC_ID
  if (!proWaitlistReady() || !segmentId || !topicId) return "error"
  const topics = [{ id: topicId, subscription: "opt_in" as const }]
  const { contacts } = new Resend(RESEND_API_KEY)
  try {
    // leave global and newsletter preferences untouched
    const lookup = () => contacts.get({ email: encodeURIComponent(email) }, withTimeout())
    let contact = await lookup()
    if (contact.error) {
      if (contact.error.statusCode !== 404) return "error"
      const created = await contacts.create({ email, segments: [{ id: segmentId }], topics }, withTimeout())
      if (!created.error) return "joined"
      if (!isAlreadyExists(created.error)) return "error"
      contact = await lookup()
    }
    if (!contact.data) return "error"
    if (contact.data.unsubscribed) return "unsubscribed"
    const { id } = contact.data
    const added = await contacts.segments.add({ contactId: id, segmentId }, withTimeout())
    if (added.error && !isAlreadyExists(added.error)) return "error"
    const updated = await contacts.topics.update({ id, topics }, withTimeout())
    return updated.error ? "error" : "joined"
  } catch {
    return "error"
  }
}
