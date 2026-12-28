<script lang="ts">
  import { ArrowUpRight } from "@lucide/svelte"
  import { COMPANY_ADDRESS_LINES } from "#lib/company-details"
  import TilesSocialLinks from "./TilesSocialLinks.svelte"
</script>

<footer class="minimal-footer">
  <div class="minimal-footer-identity">
    <a href="/" class="minimal-footer-brand" aria-label="Tiles home">
      <span class="minimal-theme-logo">
        <img src="/lighticon-96.png" alt="" width="36" height="36" class="dark:hidden" loading="lazy" decoding="async" />
        <img src="/grey-96.png" alt="" width="36" height="36" class="hidden dark:block" loading="lazy" decoding="async" />
      </span>
      <span>Tiles</span>
    </a>
    <a
      href="https://www.mozillafoundation.org/en/what-we-do/grantmaking/incubator/human-scale-ai/cohort/"
      class="minimal-footer-backer"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>In partnership with</span>
      <img
        src="/mozilla-foundation-logo.svg"
        alt="Mozilla Foundation"
        width="229"
        height="48"
        class="dark:hidden"
        loading="lazy"
        decoding="async"
      />
      <img
        src="/mofo-primary-logo-dark-rgb.svg"
        alt="Mozilla Foundation"
        width="1189"
        height="359"
        class="hidden dark:block"
        loading="lazy"
        decoding="async"
      />
    </a>
  </div>
  <div class="minimal-footer-legal">
    <p>© 2026 Tiles Privacy Technologies Pvt. Ltd.</p>
    <address class="minimal-footer-address">
      {#each COMPANY_ADDRESS_LINES as line, index (line)}
        {#if index > 0}<br />{/if}{line}
      {/each}
    </address>
    <p class="mx-auto max-w-prose text-pretty text-xs leading-relaxed text-muted-foreground">
      Apple, the Apple logo, Mac, and macOS are trademarks of Apple Inc., registered in the U.S. and other countries and regions.
      Tiles Privacy develops Tiles independently, without sponsorship or endorsement from Apple.
    </p>
  </div>
  <div class="space-y-1">
    <p class="lg:whitespace-nowrap">Embed Tiles into your product with <a href="/book/tilekit">Tilekit</a>.</p>
  </div>
  <nav class="minimal-footer-links" aria-label="Footer links">
    <a href="/sub-processors">Subprocessors</a>
    <a href="/terms">Terms</a>
    <a href="/privacy">Privacy</a>
    <a href="/refund-policy">Refunds</a>
    <a href="/press-kit">Press Kit</a>
    <a class="minimal-footer-status" href="https://status.tiles.run" target="_blank" rel="noopener noreferrer">Status<ArrowUpRight aria-hidden="true" /></a>
  </nav>
  <nav class="minimal-footer-social" aria-label="Social links">
    <TilesSocialLinks />
  </nav>
</footer>
