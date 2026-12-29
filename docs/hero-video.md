# Homepage demos

`src/lib/components/HomeHeroVideo.svelte` shows the three silent Tiles 0.5.4 recordings in a horizontal scroll-snap carousel. The tabs track playback and support left and right arrow keys. Swiping changes the selected demo. At the end of each recording, the next demo starts, wrapping back to Explore Tiles.

| Demo | Duration | VP9 | H.264 |
| --- | ---: | ---: | ---: |
| Explore Tiles | 53 s | 2.68 MB | 3.59 MB |
| Menu bar | 24 s | 1.96 MB | 2.32 MB |
| Share chats | 51 s | 4.72 MB | 5.58 MB |

## Loading and playback

Each slide has a WebP poster. Only the selected video gets a source. It starts muted and inline when the document is visible and at least half of the frame is in view. A manual pause persists across slide changes and scrolling. Reduced motion and blocked autoplay leave a Play button.

`src/lib/demo-stream.ts` uses native HLS on supported Apple devices and loads the light build of hls.js on demand for MediaSource playback. MediaSource needs `blob:` in the media CSP directive. The player prefers VP9 where supported and can fall back to H.264. Native HLS uses H.264 and controls its own buffering.

Each HLS segment is a separate file because Workers static assets can ignore HTTP range requests. The JavaScript player targets six seconds of buffer and can fetch another three-second segment while playing. In the last two seconds, the browser gets prefetch hints for the next playlist, initialization file and first segment. The service worker leaves these requests alone.

## Replacing a demo

1. Work from the original recording. Review all frames for private links, QR codes, account details and credentials before publishing. Mask sensitive content in the source used for both encodes. The Share chats web copies obscure the private browser URL and QR code.
2. Encode at 1280 × 896 and 30 fps with no audio. The example below takes a reviewed input and writes a new directory. Pick a representative poster time for each demo.
3. Give the directory a new content hash and move it to `static/demos/`. Change the corresponding path in `HomeHeroVideo.svelte`. All files under `/demos/` are cached for one year as immutable assets.
4. Keep the original standalone MP4, WebM and poster at the root of `static/` while the Own Your AI talk uses them.

```bash
mkdir -p "$name"
filter='fps=30,scale=1280:896:flags=lanczos,setsar=1'
ffmpeg -ss "$poster_time" -i "$input" -frames:v 1 -vf "$filter" \
  -c:v libwebp -quality 83 -map_metadata -1 "$name/poster.webp"

for codec in h264 vp9; do
  if [ "$codec" = h264 ]; then
    options=(-c:v libx264 -preset slow -crf 20 -sc_threshold 0)
  else
    options=(-c:v libvpx-vp9 -row-mt 1 -speed 3 -b:v 0 -crf 31 -level 4.0)
  fi
  ffmpeg -i "$input" -vf "$filter" -an "${options[@]}" -g 90 -keyint_min 90 \
    -pix_fmt yuv420p -map_metadata -1 -f hls -hls_time 3 -hls_playlist_type vod \
    -hls_flags independent_segments -hls_segment_type fmp4 \
    -hls_fmp4_init_filename "$codec-init.mp4" \
    -hls_segment_filename "$name/$codec-%02d.m4s" "$name/$codec.m3u8"
done
sha256sum "$name"/* | sha256sum | cut -c1-8
```

## Browser checks

Inspect light and dark modes at 390 px and 1440 px, plus a short phone. Confirm the controls fit, the posters and videos occupy the same area, and there are no console errors. Test swipe, arrow keys, seeking, fullscreen, a full loop, manual pause across slides, visibility changes, reduced motion, autoplay denial, codec fallback and retry. Check the network panel under throttling for initial segment requests and the handoff between clips. Check native HLS on Safari separately.
