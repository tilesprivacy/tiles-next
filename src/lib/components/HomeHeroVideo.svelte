<script lang="ts">
  import { onMount } from "svelte"
  import { Maximize, Minimize, Pause, Play, RotateCw } from "@lucide/svelte"
  import { demoStream } from "#lib/demo-stream"

  const demos = [
    { title: "Explore Tiles", path: "/demos/explore-935c3e26", description: "Ask a question, search chats and explore device settings." },
    { title: "Menu bar", path: "/demos/menu-87783861", description: "Check the active model and manage compute sharing from the Mac menu bar." },
    { title: "Share chats", path: "/demos/share-ee0dff68", description: "Compare a private, encrypted chat link with a public one." },
  ]

  let frame: HTMLDivElement
  let track: HTMLDivElement
  const videos: HTMLVideoElement[] = []
  let active = $state(0)
  let visible = $state(false)
  let inView = $state(false)
  let paused = $state(false)
  let fullscreen = $state(false)
  let failed = $state(false)
  let currentTime = $state(0)
  let duration = $state(0)
  let stream = $state.raw<ReturnType<typeof demoStream>>()
  const progress = $derived(duration > 0 ? (currentTime / duration) * 100 : 0)
  const playing = $derived(visible && inView && !paused && !failed)

  const upcoming = $derived(
    playing && duration > 0 && duration - currentTime < 2 && stream
      ? demos[(active + 1) % demos.length].path + "/" + stream.codec
      : null,
  )

  onMount(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const updateMotion = () => {
      if (motion.matches) paused = true
    }
    const updateVisibility = () => (visible = !document.hidden)
    const updateFullscreen = () => (fullscreen = document.fullscreenElement === frame)
    prepareDemo(0)
    updateMotion()
    updateVisibility()
    motion.addEventListener("change", updateMotion)
    document.addEventListener("visibilitychange", updateVisibility)
    document.addEventListener("fullscreenchange", updateFullscreen)

    const viewport = new IntersectionObserver(([entry]) => (inView = entry.intersectionRatio >= 0.5), { threshold: 0.5 })
    viewport.observe(frame)
    // Wait for a swipe to settle before attaching a new media source.
    const slides = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.99) continue
        const index = videos.indexOf(entry.target as HTMLVideoElement)
        if (index !== active) prepareDemo(index)
      }
    }, { root: track, threshold: 0.99 })
    videos.forEach((video) => slides.observe(video))
    return () => {
      stream?.destroy()
      viewport.disconnect()
      slides.disconnect()
      motion.removeEventListener("change", updateMotion)
      document.removeEventListener("visibilitychange", updateVisibility)
      document.removeEventListener("fullscreenchange", updateFullscreen)
    }
  })

  function prepareDemo(index: number) {
    stream?.destroy()
    active = index
    failed = false
    currentTime = duration = 0
    stream = demoStream(videos[active], demos[active].path, () => (paused = true), () => (failed = true))
  }

  $effect(() => {
    if (playing) stream?.play()
    else stream?.pause()
  })

  function select(index: number) {
    track.scrollTo({ left: index * track.clientWidth })
  }

  function navigate(event: KeyboardEvent, index: number) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    event.preventDefault()
    const next = (index + (event.key === "ArrowLeft" ? -1 : 1) + demos.length) % demos.length
    const button = event.currentTarget as HTMLButtonElement
    button.parentElement?.querySelectorAll("button")[next].focus()
    select(next)
  }

  function togglePlayback() {
    if (failed) {
      prepareDemo(active)
      paused = false
    } else paused = !paused
  }

  function toggleFullscreen() {
    const video = videos[active] as HTMLVideoElement & { webkitEnterFullscreen?: () => void }
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    else if (frame.requestFullscreen) frame.requestFullscreen().catch(() => video.webkitEnterFullscreen?.())
    else video.webkitEnterFullscreen?.()
  }
</script>

<svelte:head>
  {#if upcoming}
    <link rel="prefetch" href={upcoming + ".m3u8"} />
    <link rel="prefetch" href={upcoming + "-init.mp4"} />
    <link rel="prefetch" href={upcoming + "-00.m4s"} />
  {/if}
</svelte:head>

<figure class="minimal-hero-demo" aria-label="Tiles demos" aria-roledescription="carousel" data-pagefind-ignore="all">
  <div bind:this={frame} class="minimal-hero-video-frame">
    <div class="demo-track" bind:this={track}>
      {#each demos as demo, i (demo.path)}
        <video
          bind:this={videos[i]}
          class="minimal-hero-video"
          poster={demo.path + "/poster-1s.webp"}
          muted
          playsinline
          preload="none"
          width="1280"
          height="896"
          aria-hidden={i !== active}
          aria-label={demo.description}
          ondurationchange={() => {
            if (i === active && Number.isFinite(videos[i].duration)) duration = videos[i].duration
          }}
          ontimeupdate={() => {
            if (i === active) currentTime = videos[i].currentTime
          }}
          onpause={() => {
            const video = videos[i]
            if (i === active && playing && !document.hidden && !video.ended && video.readyState >= 2) paused = true
          }}
          onended={() => {
            if (i === active && playing) select((active + 1) % demos.length)
          }}
        ></video>
      {/each}
    </div>
    <div class="minimal-hero-video-controls">
      <button type="button" class="minimal-hero-video-toggle" aria-label={failed ? "Retry demo" : paused ? "Play demo" : "Pause demo"} onclick={togglePlayback}>
        {#if failed}
          <RotateCw size={16} aria-hidden="true" />
        {:else if paused}
          <Play size={16} fill="currentColor" aria-hidden="true" />
        {:else}
          <Pause size={16} fill="currentColor" aria-hidden="true" />
        {/if}
      </button>
      {#if failed}
        <span role="status" class="grow text-sm text-white">Couldn’t load this demo.</span>
      {:else}
        <input
          type="range"
          class="minimal-hero-video-scrubber"
          aria-label="Seek through the demo"
          disabled={!duration}
          min="0"
          max={duration || 100}
          step="0.1"
          value={currentTime}
          oninput={(event) => (videos[active].currentTime = event.currentTarget.valueAsNumber)}
          style:--progress={progress + "%"}
        />
      {/if}
      <button type="button" class="minimal-hero-video-toggle" aria-label={fullscreen ? "Exit full screen" : "Enter full screen"} onclick={toggleFullscreen}>
        {#if fullscreen}
          <Minimize size={16} aria-hidden="true" />
        {:else}
          <Maximize size={16} aria-hidden="true" />
        {/if}
      </button>
    </div>
  </div>
  <div class="demo-options" role="group" aria-label="Choose a demo">
    {#each demos as demo, i (demo.path)}
      <button type="button" aria-pressed={active === i} onclick={() => select(i)} onkeydown={(event) => navigate(event, i)}>
        {demo.title}
        <span style:transform={'scaleX(' + (i === active ? progress / 100 : 0) + ')'}></span>
      </button>
    {/each}
  </div>
</figure>

<style>
  .demo-track {
    display: flex;
    width: 100%;
    height: 100%;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    overscroll-behavior-x: contain;
  }

  .demo-track::-webkit-scrollbar {
    display: none;
  }

  .demo-track video {
    flex: 0 0 100%;
    min-width: 0;
    scroll-snap-align: start;
    object-fit: contain;
  }

  .demo-options {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(0.5rem, 1vw, 1rem);
  }

  .demo-options button {
    position: relative;
    min-height: 2.75rem;
    color: color-mix(in srgb, var(--foreground) 66%, transparent);
    font-size: clamp(0.8125rem, 1.1vw, 0.9375rem);
    font-weight: 500;
    letter-spacing: -0.015em;
    cursor: pointer;
  }

  .demo-options button:is([aria-pressed="true"], :hover, :focus-visible) {
    color: var(--foreground);
  }

  .demo-options button::after,
  .demo-options span {
    content: "";
    position: absolute;
    inset: auto 0 0;
    height: 2px;
    border-radius: 2px;
    background: currentColor;
    transform-origin: left;
  }

  .demo-options button::after {
    opacity: 0.22;
  }

  .demo-options button[aria-pressed="true"]::after {
    opacity: 0.4;
  }

  @media (prefers-reduced-motion: no-preference) {
    .demo-track {
      scroll-behavior: smooth;
    }

    .demo-options button[aria-pressed="true"] span {
      transition: transform 250ms linear;
    }
  }
</style>
