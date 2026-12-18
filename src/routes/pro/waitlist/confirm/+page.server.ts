import { fail } from "@sveltejs/kit"
import { dev } from "$app/env"
import { NEWSLETTER_TOKEN_KEY } from "$app/env/private"
import { devTokenKey } from "#lib/server/newsletter-dev"
import { readConfirmToken } from "#lib/server/newsletter-token"
import { confirmProWaitlist } from "#lib/server/pro-waitlist"
import type { Actions, PageServerLoad } from "./$types"

export const prerender = false

function readToken(token: string) {
  const key = NEWSLETTER_TOKEN_KEY ?? (dev ? devTokenKey() : undefined)
  return key ? readConfirmToken(token, key, Date.now(), "pro") : null
}

export const load: PageServerLoad = async ({ url, setHeaders }) => {
  setHeaders({ "Cache-Control": "no-store", "Referrer-Policy": "strict-origin" })
  const token = url.searchParams.get("token") ?? ""
  return { token: (await readToken(token)) ? token : null }
}

// a mail scanner fetching the link cannot enroll the address
export const actions: Actions = {
  default: async ({ request }) => {
    if (Number(request.headers.get("content-length")) > 4096) return fail(413, { state: "expired" as const })
    const form = await request.formData()
    const email = await readToken(String(form.get("token") ?? ""))
    if (!email) return fail(400, { state: "expired" as const })
    const state = await confirmProWaitlist(email)
    return state === "error" ? fail(502, { state }) : { state }
  },
}
