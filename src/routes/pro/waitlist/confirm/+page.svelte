<script lang="ts">
  import { onMount } from "svelte"
  import { enhance } from "$app/forms"
  import { Check } from "@lucide/svelte"

  let { data, form } = $props()
  let confirmForm = $state<HTMLFormElement>()
  let pending = $state(false)
  const view = $derived(pending ? "pending" : form?.state ?? (data.token ? "confirm" : "expired"))
  const copy = {
    confirm: ["Confirm your spot", "Confirm your email to join the Tiles Pro waitlist."],
    pending: ["Confirming your spot", "This only takes a moment."],
    joined: ["You’re on the list", "We’ll email you when Tiles Pro is available. You can keep using Tiles Free in the meantime."],
    unsubscribed: ["Your emails are turned off", "Your preferences haven’t changed. To receive Pro updates, use another address or contact hello@tiles.run."],
    expired: ["This link has expired", "Enter your email again and we’ll send you a fresh link."],
    error: ["We couldn’t confirm your spot", "Please try again in a moment."],
  } as const

  onMount(() => {
    if (data.token && !form) confirmForm?.requestSubmit()
  })
</script>

<svelte:head>
  <title>Confirm your spot on the Tiles Pro waitlist | Tiles</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<main class="mx-auto flex min-h-[100dvh] max-w-[466px] flex-col justify-center px-6 pb-16 pt-36 sm:pt-40">
  <div role="status">
    {#if view === "joined"}
      <div class="mb-5 grid size-11 place-items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
        <Check aria-hidden="true" />
      </div>
    {/if}
    <h1 class="text-3xl font-medium tracking-tight">{copy[view][0]}</h1>
    <p class="mt-3 leading-7 text-muted-foreground">{copy[view][1]}</p>
  </div>
  {#if data.token && (view === "confirm" || view === "pending" || view === "error")}
    <form method="POST" bind:this={confirmForm} use:enhance={() => {
      pending = true
      return async ({ update }) => {
        await update({ reset: false })
        pending = false
      }
    }}>
      <input type="hidden" name="token" value={data.token} />
      <button disabled={pending} type="submit" class="mt-6 h-12 w-full rounded-[10px] bg-foreground text-sm font-medium text-background">
        {view === "error" ? "Try again" : "Confirm my spot"}
      </button>
    </form>
  {:else}
    <a href={view === "joined" ? "/pricing" : "/pro/waitlist"} class="mt-6 rounded-[10px] border border-border py-3 text-center text-sm font-medium hover:bg-muted">
      {view === "joined" ? "Back to pricing" : "Request a new link"}
    </a>
  {/if}
</main>
