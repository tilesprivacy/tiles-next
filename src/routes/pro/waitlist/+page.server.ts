import { proWaitlistReady } from "#lib/server/pro-waitlist"
import type { PageServerLoad } from "./$types"

export const prerender = false
export const load: PageServerLoad = () => ({ ready: proWaitlistReady() })
