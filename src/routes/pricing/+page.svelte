<script lang="ts">
  import PricingContent from "#lib/components/PricingContent.svelte"
  import { PRICING_PAGE_DESCRIPTION } from "#lib/pricing-plans"
  import { getSocialImage } from "#lib/social-image"

  let { data } = $props()

  const title = "Pricing | Tiles"
  const canonicalUrl = "https://tiles.run/pricing"
  const image = getSocialImage()
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={PRICING_PAGE_DESCRIPTION} />
  <link rel="canonical" href={canonicalUrl} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={PRICING_PAGE_DESCRIPTION} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:site_name" content="Tiles Privacy" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:image" content={image.url} />
  <meta property="og:image:width" content={String(image.width)} />
  <meta property="og:image:height" content={String(image.height)} />
  <meta property="og:image:type" content={image.type} />
  <meta property="og:image:alt" content={image.alt} />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@tilesprivacy" />
  <meta name="twitter:creator" content="@tilesprivacy" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={PRICING_PAGE_DESCRIPTION} />
  <meta name="twitter:image" content={image.url} />
  <meta name="twitter:image:alt" content={image.alt} />
</svelte:head>

<PricingContent checkoutModes={data.checkoutModes} waitlist={data.waitlist} />
