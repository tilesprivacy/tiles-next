<script lang="ts">
  import { onMount, tick } from "svelte"
  import { Maximize, Minimize, Pause, Play, RotateCw } from "@lucide/svelte"
  import { demoStream } from "#lib/demo-stream"

  const demos = [
    { title: "Chat app", seconds: 53, path: "/demos/explore-f7f35585", poster: "/demos/explore-first-0ead6aea.webp", description: "Ask a question, search chats and explore device settings." },
    { title: "Menu bar", seconds: 24, path: "/demos/menu-b888398c", poster: "/demos/menu-first-bb7da715.webp", description: "Check the active model and manage compute sharing from the Mac menu bar." },
    { title: "Share chats", seconds: 51, path: "/demos/share-86ccab00", poster: "/demos/share-first-e224aacd.webp", description: "Compare a private, encrypted chat link with a public one." },
  ]

  let frame: HTMLDivElement
  let options: HTMLDivElement
  let drag = $state<{ id: number; x: number; time: number; width: number } | null>(null)
  let shift = $state(0)
  let previous = $state(-1)
  const videos = $state<HTMLVideoElement[]>([])
  let active = $state(0)
  let showingTitle = $state(true)
  let frameReady = $state(false)
  let visible = $state(false)
  let inView = $state(false)
  let paused = $state(false)
  let fullscreen = $state(false)
  let failed = $state(false)
  let currentTime = $state(0)
  let duration = $state(0)
  let stream = $state.raw<ReturnType<typeof demoStream>>()
  const progress = $derived(duration > 0 ? Math.min(1, currentTime / duration) : 0)
  const playing = $derived(visible && inView && !paused && !failed && !drag)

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
    return () => {
      stream?.destroy()
      viewport.disconnect()
      motion.removeEventListener("change", updateMotion)
      document.removeEventListener("visibilitychange", updateVisibility)
      document.removeEventListener("fullscreenchange", updateFullscreen)
    }
  })

  function prepareDemo(index: number) {
    stream?.destroy()
    previous = active
    active = index
    failed = false
    frameReady = false
    currentTime = duration = 0
    stream = demoStream(videos[active], demos[active].path, () => (paused = true), () => (failed = true))
  }

  $effect(() => {
    if (!playing) stream?.pause()
    else if (showingTitle) stream?.preload()
    else stream?.play()
  })

  // A native poster can disappear before the browser paints the video.
  $effect(() => {
    if (!stream || showingTitle || frameReady) return
    const video = videos[active]
    const reveal = () => (frameReady = true)
    if (video.requestVideoFrameCallback) {
      const id = video.requestVideoFrameCallback(reveal)
      return () => video.cancelVideoFrameCallback(id)
    }
    video.addEventListener("playing", reveal, { once: true })
    return () => video.removeEventListener("playing", reveal)
  })

  function select(index: number) {
    const next = (index + demos.length) % demos.length
    if (next === active) return
    const focused = options.contains(document.activeElement)
    showingTitle = true
    prepareDemo(next)
    if (focused) void tick().then(() => options.querySelector("input")?.focus({ preventScroll: true }))
  }

  function navigate(event: KeyboardEvent, index: number) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    event.preventDefault()
    select(index + (event.key === "ArrowLeft" ? -1 : 1))
  }

  function startDrag(event: PointerEvent & { currentTarget: HTMLDivElement }) {
    if (!event.isPrimary || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag = { id: event.pointerId, x: event.clientX, time: event.timeStamp, width: event.currentTarget.clientWidth }
  }

  function moveDrag(event: PointerEvent) {
    if (drag?.id !== event.pointerId) return
    shift = Math.max(-1, Math.min(1, (event.clientX - drag.x) / drag.width))
  }

  function endDrag(event: PointerEvent) {
    if (drag?.id !== event.pointerId) return
    const dx = event.clientX - drag.x
    const flick = Math.abs(dx) > 18 && Math.abs(dx) > (event.timeStamp - drag.time) * 0.45
    if (event.type === "pointerup" && (Math.abs(dx) > drag.width * 0.2 || flick)) {
      select(active + (dx < 0 ? 1 : -1))
    } else {
      previous = (active + (shift < 0 ? 1 : -1) + demos.length) % demos.length
    }
    drag = null
    shift = 0
  }

  function timestamp(seconds: number) {
    return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0")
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
    <div class="demo-stage">
      <div
        class="demo-track"
        role="group"
        aria-label={demos[active].title}
        aria-roledescription="slide"
        class:dragging={drag !== null}
        onpointerdown={startDrag}
        onpointermove={moveDrag}
        onpointerup={endDrag}
        onpointercancel={endDrag}
      >
        {#each demos as demo, i (demo.path)}
          {@const offset = (i - active + demos.length + 1) % demos.length - 1 + shift}
          <video
            bind:this={videos[i]}
            class="minimal-hero-video"
            class:moving={i === active || i === previous}
            style:--offset={offset}
            muted
            playsinline
            preload="none"
            width="1280"
            height="832"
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
              if (i === active && playing && video.paused && !document.hidden && !video.ended && video.readyState >= 2) paused = true
            }}
            onended={() => {
              if (i === active && playing) select((active + 1) % demos.length)
            }}
          ></video>
          <img
            class="demo-poster"
            class:moving={i === active || i === previous}
            class:ready={i === active && frameReady}
            style:--offset={offset}
            src={demo.poster}
            alt=""
            width="1280"
            height="832"
          />
        {/each}
      </div>
      {#if showingTitle}
        {#key active}
          <div
            class="demo-intro"
            class:running={playing}
            aria-hidden="true"
            onanimationend={() => (showingTitle = false)}
          >
            <span style:--shift={shift}>{demos[active].title}</span>
          </div>
        {/key}
      {/if}
      <button type="button" class="demo-action demo-fullscreen" aria-label={fullscreen ? "Exit full screen" : "Enter full screen"} onclick={toggleFullscreen}>
        {#if fullscreen}
          <Minimize size={16} aria-hidden="true" />
        {:else}
          <Maximize size={16} aria-hidden="true" />
        {/if}
      </button>
    </div>
    <div class="minimal-hero-video-controls">
      <button type="button" class="demo-action" aria-label={failed ? "Retry demo" : paused ? "Play demo" : "Pause demo"} onclick={togglePlayback}>
        {#if failed}
          <RotateCw size={16} aria-hidden="true" />
        {:else if paused}
          <Play size={16} fill="currentColor" aria-hidden="true" />
        {:else}
          <Pause size={16} fill="currentColor" aria-hidden="true" />
        {/if}
      </button>
      <div bind:this={options} class="demo-options" role="group" aria-label="Choose a demo">
        {#each demos as demo, i (demo.path)}
          {@const selected = active === i}
          {@const seconds = selected && duration ? duration : demo.seconds}
          {@const remaining = timestamp(Math.ceil(Math.max(0, seconds - (selected ? currentTime : 0))))}
          <div
            class="indicator"
            class:selected
            style:--progress={selected ? progress : 0}
            data-label={selected ? remaining + " left" : remaining}
          >
            <span class="mark" aria-hidden="true"></span>
            {#if selected}
              <span class="demo-title" aria-hidden="true">{demo.title}</span>
            {/if}
            {#if selected && !failed}
              <input
                type="range"
                aria-label={"Seek through " + demo.title}
                aria-valuetext={remaining + " remaining"}
                aria-disabled={showingTitle || !duration}
                min="0"
                max={seconds}
                step="0.1"
                value={currentTime}
                oninput={(event) => {
                  if (showingTitle || !duration) {
                    event.currentTarget.value = "0"
                    return
                  }
                  currentTime = event.currentTarget.valueAsNumber
                  stream?.seek(currentTime)
                }}
              />
            {:else}
              <button
                type="button"
                aria-label={demo.title}
                onclick={() => selected ? togglePlayback() : select(i)}
                onkeydown={(event) => navigate(event, i)}
              ></button>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  </div>
  {#if failed}
    <span role="status" class="block text-center text-sm text-muted-foreground">Couldn’t load this demo.</span>
  {/if}
</figure>

<style>
  .minimal-hero-demo {
    min-width: 0;
    margin: 0;
  }

  .minimal-hero-video-frame {
    --size: 44px;
    container-type: inline-size;
  }

  .demo-stage {
    --inset: 5cqw;
    position: relative;
    overflow: hidden;
    padding: var(--inset);
    background: #288ac7 url("/demos/blue-bb0e6de2.webp") center / cover no-repeat;
    border-radius: clamp(12px, 2.6cqw, 16px);
  }

  .demo-track {
    position: relative;
    aspect-ratio: 20 / 13;
    touch-action: pan-y pinch-zoom;
    user-select: none;
    cursor: grab;
  }

  .demo-track.dragging {
    cursor: grabbing;
  }

  .demo-intro {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    background: #2466ba url("/demos/title-e48527ab.webp") center / cover no-repeat;
    color: white;
    font-size: clamp(1.5rem, 7cqw, 4.5rem);
    font-weight: 500;
    line-height: 1.1;
    letter-spacing: -.04em;
    pointer-events: none;
    user-select: none;
    animation: reveal-demo 240ms ease-in-out 1.35s paused both;
  }

  .demo-intro.running {
    animation-play-state: running;
  }

  .demo-intro span {
    transform: translateX(calc(var(--shift) * 100cqw));
  }

  @keyframes reveal-demo {
    from { opacity: 1; }
    to { opacity: 0; }
  }

  .minimal-hero-video, .demo-poster {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: clamp(6px, 1.4cqw, 10px);
    pointer-events: none;
    transform: translateX(calc(var(--offset) * 112%));
  }

  .minimal-hero-video {
    box-shadow: 0 1cqw 2.6cqw -.5cqw #0003, 0 1px 3px #0002;
  }

  .demo-poster.ready {
    visibility: hidden;
  }

  @media (prefers-reduced-motion: no-preference) {
    .demo-track:not(.dragging) .moving {
      transition: transform 320ms cubic-bezier(.22, 1, .36, 1);
    }

    .indicator {
      transition: flex-grow 240ms ease-out;
    }

    .mark {
      transition: width 240ms ease-out, background-color 150ms;
    }

    .demo-action {
      transition: color 150ms, background-color 150ms;
    }

    .selected .mark::before {
      transition: transform 220ms linear;
    }
  }

  .minimal-hero-video-controls {
    --mark-size: 6px;
    display: grid;
    grid-template-columns: var(--size) minmax(0, 1fr) var(--size);
    align-items: start;
    column-gap: 4px;
    width: 100%;
    max-width: 18rem;
    margin: 6px auto 0;
  }

  .demo-title {
    margin-top: -8px;
    color: var(--muted-foreground);
    font-size: .8125rem;
    font-weight: 450;
    line-height: 1.25;
    letter-spacing: -.01em;
    white-space: nowrap;
    pointer-events: none;
  }

  button, input {
    cursor: pointer;
  }

  .demo-action {
    display: grid;
    place-items: center;
    width: var(--size);
    height: var(--size);
    border-radius: 50%;
  }

  .demo-fullscreen {
    position: absolute;
    right: var(--inset);
    bottom: var(--inset);
    color: white;
    border: 6px solid transparent;
    background-color: rgb(0 0 0 / 52%);
    background-clip: padding-box;
  }

  .demo-options {
    display: flex;
  }

  .indicator {
    position: relative;
    display: grid;
    grid-template: var(--size) auto / minmax(0, 1fr);
    place-items: center;
    width: var(--size);
  }

  .indicator.selected {
    flex-grow: 1;
  }

  .mark {
    width: var(--mark-size);
    height: var(--mark-size);
    overflow: hidden;
    border-radius: 99px;
    background: color-mix(in srgb, currentColor 48%, transparent);
  }

  .selected .mark {
    width: 75%;
  }

  .mark::before {
    content: "";
    display: block;
    height: 100%;
    border-radius: inherit;
    background: currentColor;
    transform: scaleX(var(--progress));
    transform-origin: left;
  }

  .indicator button, .indicator input {
    position: absolute;
    inset: 0;
    width: 100%;
    min-width: 0;
    height: var(--size);
    opacity: 0;
    margin-inline: auto;
  }

  .indicator input {
    width: min(100%, 75% + 16px);
  }

  .demo-action:focus-visible, .indicator:has(:focus-visible) .mark {
    outline: 2px solid currentColor;
    outline-offset: 3px;
  }

  .demo-fullscreen:focus-visible {
    outline-offset: -5px;
  }

  .indicator::after {
    content: attr(data-label);
    position: absolute;
    bottom: calc(100% + 4px);
    left: 50%;
    transform: translateX(-50%);
    display: none;
    color: var(--background);
    background: var(--foreground);
    border-radius: 7px;
    padding: 5px 10px;
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    pointer-events: none;
  }

  .indicator:has(:focus-visible)::after {
    display: block;
  }

  @media (hover: hover) {
    .demo-action:hover {
      background-color: var(--accent);
    }

    .demo-fullscreen:hover {
      background-color: rgb(0 0 0 / 72%);
    }

    .indicator:not(.selected):hover .mark {
      background: currentColor;
    }

    .indicator:hover::after {
      display: block;
    }
  }

  .minimal-hero-video-frame:fullscreen {
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    background: #000;
    color: #fff;
  }

  .minimal-hero-video-frame:fullscreen .minimal-hero-video-controls {
    --accent: #27272a;
    --muted-foreground: #a1a1aa;
    margin-block: 12px;
  }

  .minimal-hero-video-frame:fullscreen .demo-stage {
    --inset: 0px;
    border-radius: 0;
    background: none;
  }

  .minimal-hero-video-frame:fullscreen .demo-track {
    height: 100%;
    aspect-ratio: auto;
  }

  .minimal-hero-video-frame:fullscreen video {
    box-shadow: none;
  }
</style>
