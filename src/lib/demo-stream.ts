import type Hls from "hls.js"

// Only the selected slide owns a stream. Keep its buffer on pause and release
// outstanding requests when the visitor switches demos.
export function demoStream(video: HTMLVideoElement, path: string, blocked: () => void, failed: () => void) {
  let hls: Hls | undefined
  let disposed = false
  let intent: "pause" | "preload" | "play" = "pause"
  let loading = false
  let ready = false
  let codec = "h264"

  function finishSeek() {
    if (intent === "pause") hls?.pauseBuffering()
  }

  function resume() {
    if (disposed || intent === "pause") return
    hls?.resumeBuffering()
    if (intent === "preload") return
    video.play().catch((error: DOMException) => {
      if (intent !== "play" || disposed || error.name === "AbortError") return
      if (error.name === "NotAllowedError") blocked()
      else failed()
    })
  }

  function startHls(HlsClass: typeof Hls) {
    const player = new HlsClass({
      enableWorker: false,
      maxBufferLength: 6,
      maxMaxBufferLength: 6,
      backBufferLength: 6,
    })
    hls = player
    player.on(HlsClass.Events.ERROR, (_, error) => {
      if (disposed || !error.fatal) return
      if (codec === "vp9") {
        // A failed MediaSource may no longer accept buffers for another codec.
        player.destroy()
        ready = false
        codec = "h264"
        startHls(HlsClass)
      } else failed()
    })
    player.on(HlsClass.Events.MANIFEST_PARSED, () => {
      ready = true
      if (intent === "pause") player.pauseBuffering()
      else resume()
    })
    player.loadSource(path + "/" + codec + ".m3u8")
    player.attachMedia(video)
  }

  async function load() {
    loading = true
    video.muted = true
    const vp9 = window.MediaSource?.isTypeSupported('video/mp4; codecs="vp09.00.40.08"')
    // Safari has a native HLS stack. Some Chromium versions also report HLS
    // support but play fragmented MP4 more reliably through MediaSource.
    if (video.canPlayType("application/vnd.apple.mpegurl") && ("ManagedMediaSource" in window || !vp9)) {
      video.addEventListener("error", failed)
      video.preload = "auto"
      video.src = path + "/h264.m3u8"
      ready = true
      resume()
      return
    }

    const { default: Hls } = await import("hls.js/light")
    if (disposed) return
    if (intent === "pause") {
      loading = false
      return
    }
    if (!Hls.isSupported()) {
      failed()
      return
    }
    if (vp9) codec = "vp9"
    startHls(Hls)
  }

  function request(mode: "preload" | "play") {
    intent = mode
    if (ready) resume()
    else if (!loading) {
      load().catch(() => {
        if (!disposed) failed()
      })
    }
  }

  return {
    get codec() {
      return codec
    },
    preload() {
      request("preload")
    },
    play() {
      request("play")
    },
    pause() {
      intent = "pause"
      video.pause()
      hls?.pauseBuffering()
    },
    seek(seconds: number) {
      video.currentTime = seconds
      // A paused seek can land outside the six seconds already buffered.
      if (hls && intent === "pause" && video.seeking) {
        video.addEventListener("seeked", finishSeek, { once: true })
        hls.resumeBuffering()
      }
    },
    destroy() {
      disposed = true
      video.removeEventListener("seeked", finishSeek)
      video.removeEventListener("error", failed)
      hls?.destroy()
      video.removeAttribute("src")
      video.preload = "none"
      video.load()
    },
  }
}
