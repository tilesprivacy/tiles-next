<script lang="ts">
  import { onMount, tick } from "svelte"
  import { Maximize, Minimize, Pause, Play, RotateCw } from "@lucide/svelte"
  import { demoStream } from "#lib/demo-stream"

  const demos = [
    { title: "Chat & search", seconds: 53, path: "/demos/explore-f7f35585", description: "Ask a question, search chats and explore device settings." },
    { title: "Menu bar", seconds: 24, path: "/demos/menu-b888398c", description: "Check the active model and manage compute sharing from the Mac menu bar." },
    { title: "Share chats", seconds: 51, path: "/demos/share-86ccab00", description: "Compare a private, encrypted chat link with a public one." },
  ]

  let frame: HTMLDivElement
  let options: HTMLDivElement
  let drag = $state<{ id: number; x: number; time: number; width: number } | null>(null)
  let shift = $state(0)
  let previous = $state(-1)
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
    currentTime = duration = 0
    stream = demoStream(videos[active], demos[active].path, () => (paused = true), () => (failed = true))
  }

  $effect(() => {
    if (playing) stream?.play()
    else stream?.pause()
  })

  function select(index: number) {
    const next = (index + demos.length) % demos.length
    if (next === active) return
    const focused = options.contains(document.activeElement)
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
            style:--scale={1 - Math.abs(offset) * 0.12}
            poster={demo.path + "/poster-1s.webp"}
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
        {/each}
      </div>
      <button type="button" class="demo-fullscreen" aria-label={fullscreen ? "Exit full screen" : "Enter full screen"} onclick={toggleFullscreen}>
        {#if fullscreen}
          <Minimize size={16} aria-hidden="true" />
        {:else}
          <Maximize size={16} aria-hidden="true" />
        {/if}
      </button>
    </div>
    <div class="minimal-hero-video-controls">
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
            <span class="demo-title" aria-hidden="true">{demo.title}</span>
            {#if selected && !failed}
              <input
                type="range"
                aria-label={"Seek through " + demo.title}
                aria-valuetext={remaining + " remaining"}
                aria-disabled={!duration}
                min="0"
                max={seconds}
                step="0.1"
                value={currentTime}
                oninput={(event) => {
                  if (!duration) {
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
      <button type="button" class="minimal-hero-video-toggle" aria-label={failed ? "Retry demo" : paused ? "Play demo" : "Pause demo"} onclick={togglePlayback}>
        {#if failed}
          <RotateCw size={22} aria-hidden="true" />
        {:else if paused}
          <Play size={22} fill="currentColor" aria-hidden="true" />
        {:else}
          <Pause size={24} fill="currentColor" aria-hidden="true" />
        {/if}
      </button>
    </div>
  </div>
  {#if failed}
    <span role="status" class="text-center text-sm">Couldn’t load this demo.</span>
  {/if}
</figure>

<style>
  .minimal-hero-demo {
    min-width: 0;
    margin: 0;
  }

  .minimal-hero-video-frame {
    container-type: inline-size;
  }

  .demo-stage {
    position: relative;
    overflow: hidden;
    padding: 6%;
    background: #288ac7 url("/demos/blue-bb0e6de2.webp") center / cover no-repeat;
    border-radius: clamp(14px, 1.5vw, 22px);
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

  .minimal-hero-video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: clamp(6px, 1.8cqw, 12px);
    background: #0d0f0e;
    box-shadow: 0 2cqw 5cqw -1.5cqw #000d3366, 0 2px 6px #000d3326;
    pointer-events: none;
    transform: translateX(calc(var(--offset) * 112%));
  }

  @media (prefers-reduced-motion: no-preference) {
    .minimal-hero-video {
      transform: translateX(calc(var(--offset) * 112%)) perspective(1000px)
        rotateY(calc(var(--offset) * -28deg)) scale(var(--scale));
    }

    .demo-track:not(.dragging) .moving {
      transition: transform 540ms cubic-bezier(.2, .8, .2, 1);
    }

    .mark {
      transition: width 400ms cubic-bezier(.645, .045, .355, 1), background-color 150ms;
    }

    .minimal-hero-video-toggle {
      transition: background-color 150ms, scale 150ms ease-out;
    }

    .minimal-hero-video-toggle:active {
      scale: .97;
    }

    .selected .mark::before {
      transition: transform 220ms linear;
    }
  }

  .minimal-hero-video-controls {
    --size: clamp(44px, 11cqw, 56px);
    --gap: clamp(8px, 2.4cqw, 12px);
    display: grid;
    grid-template-columns: 1fr min(24rem, 100% - 2 * (var(--size) + var(--gap))) 1fr;
    align-items: start;
    gap: var(--gap);
    margin-top: 24px;
  }

  button, input {
    cursor: pointer;
  }

  .demo-fullscreen {
    position: absolute;
    right: 0;
    bottom: 0;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    color: white;
    background: rgb(0 0 0 / 56%);
    border: 6px solid transparent;
    background-clip: padding-box;
  }

  .demo-fullscreen:hover {
    background-color: rgb(0 0 0 / 75%);
  }

  .demo-fullscreen:focus-visible {
    outline: 2px solid white;
    outline-offset: -5px;
  }

  .demo-options::before, .minimal-hero-video-toggle {
    height: var(--size);
    border-radius: 999px;
    background: var(--accent);
  }

  .minimal-hero-video-toggle {
    display: grid;
    place-items: center;
    width: var(--size);
  }

  .minimal-hero-video-toggle:hover {
    background: color-mix(in srgb, var(--accent) 80%, transparent);
  }

  .demo-options {
    grid-column: 2;
    position: relative;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .demo-options::before {
    content: "";
    position: absolute;
    inset: 0 0 auto;
  }

  .indicator {
    position: relative;
    display: grid;
    grid-template-rows: var(--size) auto;
    justify-items: center;
    gap: 8px;
  }

  .demo-title {
    font-size: clamp(.6875rem, 3.3cqw, .8125rem);
    font-weight: 500;
    line-height: 1.2;
    text-align: center;
    text-wrap: balance;
    letter-spacing: -.015em;
  }

  .selected .demo-title {
    font-weight: 650;
  }

  .mark {
    align-self: center;
    width: 10px;
    height: 10px;
    overflow: hidden;
    border-radius: 99px;
    background: var(--muted-foreground);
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

  .indicator:not(.selected):hover .mark {
    background: currentColor;
  }

  .indicator button, .indicator input {
    position: absolute;
    inset: 0;
    width: 100%;
    min-width: 0;
    height: 100%;
    opacity: 0;
    margin: auto;
  }

  .indicator input {
    width: min(100%, 75% + 16px);
    height: var(--size);
    margin-block: 0;
  }

  .minimal-hero-video-toggle:focus-visible, .indicator:has(:focus-visible) .mark {
    outline: 2px solid currentColor;
    outline-offset: 3px;
  }

  .indicator::after {
    content: attr(data-label);
    position: absolute;
    bottom: calc(100% + 4px);
    left: 50%;
    transform: translateX(-50%);
    display: none;
    color: white;
    background: #18181be8;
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
    .indicator:hover::after {
      display: block;
    }
  }

  @container (max-width: 430px) {
    .demo-stage { padding: 5%; }
  }

  @container (max-width: 20.5rem) {
    /* Keep the row stable when a bold title wraps. */
    .demo-title { min-height: 2lh; }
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
    padding: 0;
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
