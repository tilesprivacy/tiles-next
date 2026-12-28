import { signupHandler } from "#lib/server/signup-request"

export const prerender = false
export const POST = signupHandler("newsletter")
