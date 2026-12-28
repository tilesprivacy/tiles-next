<script lang="ts">
  import type { Snippet } from "svelte"
  import SiteFooter from "#lib/components/SiteFooter.svelte"

  let { children }: { children: Snippet } = $props()
</script>

<div class="flex min-h-[100dvh] flex-col bg-background text-foreground">
  <main
    class="legal-page-content flex-1 flex flex-col items-start justify-center gap-6 sm:gap-8 md:gap-12 lg:gap-16 xl:gap-20 px-4 sm:px-6 md:px-8 lg:px-12 pb-20 pt-[calc(8.5rem+env(safe-area-inset-top,0px))] lg:pb-32 lg:pt-[calc(10.5rem+env(safe-area-inset-top,0px))] w-full max-w-3xl mx-auto"
  >
    <div class="w-full space-y-6 text-base leading-[1.7] text-foreground/80 sm:space-y-8
          [&_h1]:text-[clamp(2.25rem,4vw,2.5rem)] [&_h1]:font-normal [&_h1]:leading-[1.1] [&_h1]:tracking-[-0.035em] [&_h1]:text-balance
          [&_h2]:text-[1.375rem] [&_h2]:font-semibold [&_h2]:leading-[1.25] [&_h2]:tracking-[-0.02em] [&_h2]:text-balance lg:[&_h2]:text-2xl
          [&_h3]:text-[1.0625rem] [&_h3]:font-semibold [&_h3]:leading-[1.35] [&_h3]:tracking-[-0.01em] [&_h3]:text-balance
          [&_.last-updated]:text-xs [&_.last-updated]:sm:text-sm
          [&_.contact-info]:text-xs [&_.contact-info]:sm:text-sm
        ">
      {@render children()}
    </div>
  </main>
  <SiteFooter />
</div>

<style>
  :global(.legal-page-content h1),
  :global(.legal-page-content h2),
  :global(.legal-page-content h3) {
    color: var(--foreground) !important;
  }
  :global(.legal-page-content .last-updated) {
    font-style: italic;
  }
  :global(.legal-page-content .last-updated),
  :global(.legal-page-content .contact-info) {
    color: var(--muted-foreground) !important;
  }
  :global(.legal-page-content .legal-table) {
    width: 100%;
    font-size: 0.875rem;
    line-height: 1.55;
    text-align: left;
  }
  :global(.legal-table :is(th, td)) {
    padding: 0.875rem 0.625rem;
    vertical-align: top;
    border-bottom: 1px solid var(--border);
  }
  :global(.legal-table th) {
    font-weight: 600;
    color: var(--foreground);
  }
  @media (max-width: 639px) {
    :global(.legal-table thead) {
      position: absolute;
      clip-path: inset(50%);
      width: 1px;
      height: 1px;
      overflow: hidden;
    }
    :global(.legal-table tbody tr) {
      display: grid;
      gap: 0.75rem;
      padding-block: 1.25rem;
      border-bottom: 1px solid var(--border);
    }
    :global(.legal-table :is(th, td)) {
      padding: 0;
      border: 0;
    }
    :global(.legal-table td::before) {
      content: attr(data-label);
      display: block;
      font-weight: 500;
      color: var(--muted-foreground);
    }
  }
  :global(.legal-page-content a) {
    color: var(--foreground) !important;
  }
  :global(.legal-page-content a:hover) {
    opacity: 0.7;
  }
</style>
