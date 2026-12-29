/**
 * Open Graph images for the site's own pages.
 *
 * The default card is supplied artwork; plugin cards are drawn at build time
 * by `scripts/og-images.ts`. Two rules this module exists to hold:
 *
 * - Social images are served from this site, never from a third party, so a
 *   moved file or a repo visibility change can't break every card at once.
 * - General site pages use one visually consistent Tiles card. Their page
 *   names remain available in the Open Graph and Twitter title metadata.
 *
 * Pages with their own artwork stay on it: blog posts use their cover images
 * (`standard-site.ts`), and plugin details use plugin-specific cards.
 */
import { SITE_ORIGIN } from "#lib/absolute-url"

/** Size of every generated plugin card. */
export const SOCIAL_IMAGE_WIDTH = 1200
export const SOCIAL_IMAGE_HEIGHT = 630

export interface SocialImage {
  url: string
  width: number
  height: number
  type: "image/png"
  alt: string
}

/** Absolute URL of a card in `static/og/generated/`. */
export function generatedOgImageUrl(fileName: string): string {
  return `${SITE_ORIGIN}/og/generated/${fileName}`
}

function card(fileName: string, alt: string): SocialImage {
  return {
    url: generatedOgImageUrl(fileName),
    width: SOCIAL_IMAGE_WIDTH,
    height: SOCIAL_IMAGE_HEIGHT,
    type: "image/png",
    alt,
  }
}

/**
 * Shared Tiles card for a site page. `title` is only used for descriptive alt
 * text; the image itself uses the supplied Tiles Privacy brand artwork.
 */
export function getSocialImage(title?: string): SocialImage {
  return {
    url: `${SITE_ORIGIN}/og/tiles-privacy.png`,
    width: 1731,
    height: 909,
    type: "image/png",
    alt: title ? `${title} | Tiles Privacy: Privacy for everyone` : "Tiles Privacy: Privacy for everyone",
  }
}

/** The same card, for the `twitter.images` shorthand that takes a bare URL. */
export function getSocialImageUrl(title?: string): string {
  return getSocialImage(title).url
}

interface PluginSocialImageInput {
  slug: string
  name: string
  description: string
}

/** Card for a plugin detail page, using the plugin's own identity and copy. */
export function getPluginSocialImage({ slug, name, description }: PluginSocialImageInput): SocialImage {
  return card(`plugin-${slug}.png`, `${name} plugin for Tiles: ${description}`)
}
