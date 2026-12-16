import { SHOW_PRICING } from "#lib/feature-flags"
import { PRICING_PLANS } from "#lib/pricing-plans"
import { getPolarCheckoutMode } from "#lib/server/polar"

export const prerender = false

export function GET() {
  const plus = getPolarCheckoutMode("plus")
  const plans = PRICING_PLANS.map(({ id, name, price, cadence, tagline, featuresIntro, features, ctaLabel }) => {
    const card = { id, name, tagline, featuresIntro, features }
    if (id === "pro") return { ...card, ctaLabel }
    if (id === "free") return { ...card, price, ctaLabel: "Current plan" }
    return {
      ...card,
      price,
      cadence,
      ctaLabel: "Subscribe now",
      url: SHOW_PRICING && plus.kind === "link" ? plus.url : undefined,
    }
  })

  return Response.json({
    title: "Early Supporter Plans",
    description: "Get special pricing and support Tiles’ independent development.",
    plans,
  })
}
