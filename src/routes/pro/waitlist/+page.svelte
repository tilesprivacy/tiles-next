<script lang="ts">
  import { Check } from "@lucide/svelte"
  import NewsletterForm from "#lib/components/NewsletterForm.svelte"

  let { data } = $props()
  let sent = $state(false)
</script>

<svelte:head>
  <title>Join the Tiles Pro waitlist | Tiles</title>
  <meta name="description" content="Get an email when Tiles Pro opens. Joining the waitlist is free." />
  <link rel="canonical" href="https://tiles.run/pro/waitlist" />
</svelte:head>

<main class="mx-auto flex min-h-[100dvh] max-w-[466px] flex-col justify-center px-6 pb-16 pt-36 sm:pt-40">
  {#if sent}
    <div role="status">
      <div class="mb-5 grid size-11 place-items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
        <Check aria-hidden="true" />
      </div>
      <h1 class="text-3xl font-medium tracking-tight">Check your inbox</h1>
      <p class="mt-3 leading-7 text-muted-foreground">Open the email from Tiles and confirm your address to join the Pro waitlist.</p>
    </div>
    <button class="mt-6 self-start text-sm underline underline-offset-4" onclick={() => (sent = false)}>Try another email</button>
  {:else}
    <h1 class="text-balance text-3xl font-medium tracking-[-0.035em]">Join the Tiles Pro waitlist</h1>
    {#if data.ready}
      <p class="mb-6 mt-3 leading-7 text-muted-foreground">We’ll email you when Tiles Pro opens.</p>
      <NewsletterForm waitlist onSent={() => (sent = true)} />
      <p class="mt-4 text-[13px] leading-5 text-muted-foreground">No payment required. You’ll only get emails about Tiles Pro.</p>
    {:else}
      <p role="status" class="mt-3 leading-7 text-muted-foreground">The waitlist is temporarily unavailable. Please try again later.</p>
      <a href="/pricing" class="mt-6 self-start text-sm underline underline-offset-4">Back to pricing</a>
    {/if}
  {/if}
</main>
