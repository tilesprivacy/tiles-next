<script lang="ts">
  import { siInstagram, siYoutube } from "simple-icons"
  import FaBluesky from "./icons/FaBluesky.svelte"
  import FaDiscord from "./icons/FaDiscord.svelte"
  import FaLinkedinIn from "./icons/FaLinkedinIn.svelte"
  import FaXTwitter from "./icons/FaXTwitter.svelte"
  import SiHuggingface from "./icons/SiHuggingface.svelte"
  import TangledIcon from "./TangledIcon.svelte"
  import FaGithub from "./icons/FaGithub.svelte"
  import { DISCORD_URL } from "#lib/community-links"

  let { navigation = false, onclick }: { navigation?: boolean; onclick?: () => void } = $props()

  const socialChannels = [
    { href: "https://www.instagram.com/tilesprivacy?lqvp=MW5nZ3g2Y2gzdGlnaQ==", icon: siInstagram },
    { href: "https://youtube.com/@tilesprivacy", icon: siYoutube },
  ]
</script>

{#snippet communityLinks()}
  <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" aria-label="Discord" {onclick}><FaDiscord aria-hidden="true" /></a>
  {#each socialChannels as { href, icon } (href)}
    <a {href} target="_blank" rel="noopener noreferrer" aria-label={icon.title} {onclick}>
      <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>
    </a>
  {/each}
{/snippet}

{#if navigation}
  <a href="https://github.com/tilesprivacy/tiles" target="_blank" rel="noopener noreferrer" aria-label="GitHub" {onclick}><FaGithub aria-hidden="true" /></a>
  {@render communityLinks()}
{/if}
<a href="https://x.com/tilesprivacy" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" {onclick}><FaXTwitter aria-hidden="true" /></a>
<a href="https://bsky.app/profile/tiles.run" target="_blank" rel="noopener noreferrer" aria-label="Bluesky" {onclick}><FaBluesky aria-hidden="true" /></a>
<a href="https://www.linkedin.com/company/tilesprivacy/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" {onclick}><FaLinkedinIn aria-hidden="true" /></a>
{#if !navigation}
  {@render communityLinks()}
{/if}
<a href="https://tangled.org/tiles.run" target="_blank" rel="noopener noreferrer" aria-label="Tangled" {onclick}><TangledIcon aria-hidden="true" /></a>
<a href="https://huggingface.co/tilesprivacy" target="_blank" rel="noopener noreferrer" aria-label="Hugging Face" {onclick}><SiHuggingface aria-hidden="true" /></a>
