import { absoluteUrl } from "#lib/absolute-url"
import { SHOW_PRICING } from "#lib/feature-flags"
import { FAQ_TITLE, PRICING_FAQS, PRICING_FOOTNOTES, PRICING_LEGAL, PRICING_PLANS } from "#lib/pricing-plans"
import { proWaitlistReady } from "#lib/server/pro-waitlist"
import { getPolarCheckoutMode } from "#lib/server/polar"

export const prerender = false

function link({ label, href }: { label: string; href: string }) {
  return { label, url: href.startsWith("/") ? absoluteUrl(href) : href }
}

export function GET() {
  const plus = getPolarCheckoutMode("plus")
  const plans = PRICING_PLANS.map(({ id, name, price, cadence, tagline, featuresIntro, features, ctaLabel }) => {
    const card = { id, name, tagline, featuresIntro, features }
    if (id === "pro") return {
      ...card,
      availabilityLabel: "Coming soon",
      ctaLabel,
      url: SHOW_PRICING && proWaitlistReady() ? absoluteUrl("/pro/waitlist") : undefined,
    }
    if (id === "free") return { ...card, featuresIntro: "Included in Free", price, ctaLabel: "Current plan" }
    return {
      ...card,
      price,
      cadence,
      ctaLabel,
      url: SHOW_PRICING && plus.kind === "link" ? plus.url : undefined,
    }
  })

  return Response.json({
    schemaVersion: 1,
    title: "Early Supporter Plans",
    description: "Get special pricing and support Tiles’ independent development.",
    plans,
    footnotes: PRICING_FOOTNOTES.map(({ marker, text, link: action }) => ({
      marker,
      text,
      link: action && link(action),
    })),
    // older clients add the first asterisk themselves
    footnote: PRICING_FOOTNOTES.map(({ marker, text }) => `${marker} ${text}`).join("\n").replace(/^\* /, "") || undefined,
    license: { prompt: "Already have a license key?", ctaLabel: "Enter license key" },
    sponsor: {
      title: "Become a sponsor",
      description: "Support a small team building private, local-first AI that preserves user agency.",
      ctaLabel: "Sponsor us",
      url: "https://github.com/sponsors/tilesprivacy",
    },
    faq: {
      title: FAQ_TITLE,
      items: PRICING_FAQS.map(({ question, answer, link: action }) => ({
        question,
        answer,
        // older daemons reject the entire catalog for a new mail destination
        ...(action && (answer.includes(action.label) ? { inlineLink: link(action) } : { link: link(action) })),
      })),
    },
    legal: PRICING_LEGAL.map((part) => typeof part === "string" ? part : link(part)),
  })
}
