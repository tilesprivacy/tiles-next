<script lang="ts">
  import { siInstagram, siYoutube } from "simple-icons"
  import FaBluesky from "./icons/FaBluesky.svelte"
  import FaDiscord from "./icons/FaDiscord.svelte"
  import FaLinkedinIn from "./icons/FaLinkedinIn.svelte"
  import FaXTwitter from "./icons/FaXTwitter.svelte"
  import SiHuggingface from "./icons/SiHuggingface.svelte"
  import TangledIcon from "./TangledIcon.svelte"
  import { DISCORD_URL } from "#lib/community-links"

  const socialChannels = [
    { href: "https://www.instagram.com/tilesprivacy?lqvp=MW5nZ3g2Y2gzdGlnaQ==", icon: siInstagram },
    { href: "https://youtube.com/@tilesprivacy", icon: siYoutube },
  ]
</script>

<a href="https://x.com/tilesprivacy" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)"><FaXTwitter aria-hidden="true" /></a>
<a href="https://bsky.app/profile/tiles.run" target="_blank" rel="noopener noreferrer" aria-label="Bluesky"><FaBluesky aria-hidden="true" /></a>
<a href="https://www.linkedin.com/company/tilesprivacy/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn aria-hidden="true" /></a>
<a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" aria-label="Discord"><FaDiscord aria-hidden="true" /></a>
{#each socialChannels as { href, icon } (href)}
  <a {href} target="_blank" rel="noopener noreferrer" aria-label={icon.title}>
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>
  </a>
{/each}
<a href="https://tangled.org/tiles.run" target="_blank" rel="noopener noreferrer" aria-label="Tangled"><TangledIcon aria-hidden="true" /></a>
<a href="https://huggingface.co/tilesprivacy" target="_blank" rel="noopener noreferrer" aria-label="Hugging Face"><SiHuggingface aria-hidden="true" /></a>
