# Homepage demos

`src/lib/components/HomeHeroVideo.svelte` shows the three silent Tiles 0.5.4 recordings over a single stationary blue background. The carousel stays beside the introduction on desktop and stacks below it on mobile.

Each demo opens with its title centered in white on a blue image that fills the frame. The title holds for 1.35 seconds, then fades out over 240 ms before the recording starts. Pausing, dragging, switching tabs or scrolling out of view pauses the title as well. Resuming a recording keeps its position and skips the title.

The controls sit below the recording, with play/pause on the left, three indicators in the center and fullscreen on the right. Only the active demo’s name appears, centered directly beneath its seek bar. Swipe, drag or choose a dot to change demos. Hover or focus a dot to see the time. The active dot expands into a seek bar that fills as the video plays. The muted portion and tooltip show the time remaining. The bar stops when paused and follows seeks. Arrow keys on the slider seek through the recording. Each demo advances when it ends, looping back to Chat app after Share chats.

| Demo | Duration | VP9 | H.264 |
| --- | ---: | ---: | ---: |
| Chat app | 53 s | 3.10 MB | 3.43 MB |
| Menu bar | 24 s | 2.27 MB | 2.48 MB |
| Share chats | 51 s | 5.78 MB | 6.76 MB |

## Loading and playback

The title cards share an 11 KB WebP. The blue image behind the recordings is a 21 KB WebP. Each slide has its own WebP poster from 00:01. Only the selected video gets a source. It starts muted and inline when the document is visible and at least half of the frame is in view. A manual pause persists across slide changes and scrolling. Reduced motion and blocked autoplay leave a Play button.

`src/lib/demo-stream.ts` uses native HLS on supported Apple devices and loads the light build of hls.js on demand for MediaSource playback. MediaSource needs `blob:` in the media CSP directive. The player prefers VP9 where supported and can fall back to H.264. Native HLS uses H.264 and controls its own buffering.

Each HLS segment is a separate file because Workers static assets can ignore HTTP range requests. The JavaScript player targets six seconds of buffer and can fetch another three-second segment while playing. In the last two seconds, the browser gets prefetch hints for the next playlist, initialization file and first segment. The service worker leaves these requests alone.

## Replacing a demo

1. Work from the recording without the blue background. Review all frames for private links, QR codes, account details and credentials before publishing. Mask sensitive content in the source used for both encodes. The Share chats web copies obscure the private browser URL and QR code.
2. Encode at 1280 × 832 and 30 fps with no audio. The example below takes a reviewed input and writes a new directory. Use the frame at 00:01 for each poster.
3. Give the directory a new content hash and move it to `static/demos/`. Update the path and rounded duration in seconds in `HomeHeroVideo.svelte` so the indicator has the right size before the stream loads. All files under `/demos/` are cached for one year as immutable assets.
4. Keep the original standalone MP4, WebM and poster at the root of `static/` while the Own Your AI talk uses them.

```bash
mkdir -p "$name"
filter='fps=30,scale=1280:832:flags=lanczos,setsar=1'
ffmpeg -ss 1 -i "$input" -frames:v 1 -vf "$filter" \
  -c:v libwebp -quality 86 -map_metadata -1 "$name/poster-1s.webp"

for codec in h264 vp9; do
  if [ "$codec" = h264 ]; then
    options=(-c:v libx264 -preset medium -crf 19 -sc_threshold 0)
  else
    options=(-c:v libvpx-vp9 -row-mt 1 -speed 3 -b:v 0 -crf 30 -level 4.0)
  fi
  ffmpeg -i "$input" -vf "$filter" -an "${options[@]}" -g 90 -keyint_min 90 \
    -pix_fmt yuv420p -map_metadata -1 -f hls -hls_time 3 -hls_playlist_type vod \
    -hls_flags independent_segments -hls_segment_type fmp4 \
    -hls_fmp4_init_filename "$codec-init.mp4" \
    -hls_segment_filename "$name/$codec-%02d.m4s" "$name/$codec.m3u8"
done
(cd "$name" && sha256sum * | sha256sum | cut -c1-8)
```

## Browser checks

Inspect light and dark modes at 390 px and 1440 px, plus a short phone. Confirm the title appears before each recording starts, the matching label stays centered under the active bar in all three positions, the controls fit, the posters and videos occupy the same area, and there are no console errors. Test swipe, arrow keys, seeking, fullscreen, a full loop, manual pause across slides, visibility changes, reduced motion, autoplay denial, codec fallback and retry. Check the network panel under throttling for initial segment requests and the handoff between clips. Check native HLS on Safari separately.
