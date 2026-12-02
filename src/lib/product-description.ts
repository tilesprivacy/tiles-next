export const TILES_PRODUCT_DESCRIPTION_CORE =
  "A local-first, collaborative AI assistant that works for you." as const

export const TILES_PRODUCT_TECHNOLOGY_LINE =
  "Built with open models and decentralized protocols." as const

export const TILES_PRODUCT_DESCRIPTION =
  `${TILES_PRODUCT_DESCRIPTION_CORE} ${TILES_PRODUCT_TECHNOLOGY_LINE}` as const

/** Homepage metadata and default Open Graph image tagline. */
export const TILES_HOMEPAGE_DESCRIPTION =
  TILES_PRODUCT_DESCRIPTION

/** Short blurb for blog and research article footers. */
export const TILES_PRODUCT_DESCRIPTION_SHORT =
  TILES_PRODUCT_DESCRIPTION

/** Browser tab title (hero headline). */
export const TILES_SITE_TITLE =
  `Tiles: ${TILES_PRODUCT_DESCRIPTION_CORE}` as const

/** Short brand title for social previews, where the description is shown separately. */
export const TILES_SOCIAL_TITLE = "Tiles" as const

/** Primary Download Tiles CTA label on homepage hero and footer. */
export const DOWNLOAD_TILES_CTA_LABEL = "Download Tiles" as const

/** Compact platform line under primary Download Tiles CTAs (plain text for indexes). */
export const DOWNLOAD_PLATFORM_MACOS_LABEL = "Mac with Apple silicon" as const

export const DOWNLOAD_PLATFORM_LINUX_LABEL = "Linux" as const

/** Linux requirement line under section headings on /download and in download emails. */
export const DOWNLOAD_PLATFORM_LINUX_REQUIREMENT_LABEL =
  "16 GB VRAM recommended" as const

export const DOWNLOAD_PLATFORM_SUBTEXT =
  `For ${DOWNLOAD_PLATFORM_MACOS_LABEL} and for ${DOWNLOAD_PLATFORM_LINUX_LABEL}` as const

/** Pricing note under primary Download Tiles CTAs, split around the /pricing link. */
export const DOWNLOAD_PRICING_NOTE_LABEL = "Free to start." as const

export const DOWNLOAD_PRICING_LINK_LABEL = "See pricing" as const
