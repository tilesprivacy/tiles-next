# Landing page demo

The homepage uses the Tiles 0.5.4 Basic Functionality recording. The silent demo runs for about 53 seconds and shows chat, search, models, device pairing and settings.

| Asset in `static/` | Encoding | Bytes |
| --- | --- | ---: |
| `tiles-demo.7b3d9f33.mp4` | H.264 Main, level 4.0, 8-bit YUV 4:2:0 | 2,599,665 |
| `tiles-demo.4559cff4.webm` | VP9, 8-bit YUV 4:2:0 | 3,094,615 |
| `tiles-demo-poster.a259cfc0.webp` | WebP still from the first frame | 16,390 |

Both videos preserve the full 3024 × 1964 recording at half resolution (1512 × 982) and 30 fps. The MP4 puts its metadata first for fast startup. WebM provides a fallback. The player shows the poster until a visitor starts the demo, then loops inline with controls for playback, seeking and full screen.

The poster and video share the previous demo’s 1280 × 896 frame. The CSS in `src/app.css` centers the recording at 86% width over a blue-to-teal gradient. Full screen removes the inset, rounded corners and shadow so the recording uses all available space.

## Re-encode

Use FFmpeg with libx264, libvpx-vp9 and libwebp. Save the original recording as `source.mp4`.

```sh
ffmpeg -i source.mp4 -map 0:v:0 -an \
  -vf 'fps=30,scale=1512:982:flags=lanczos,setsar=1' \
  -c:v libx264 -threads 4 -preset slow -crf 23 -profile:v main -level 4.0 \
  -pix_fmt yuv420p -movflags +faststart -map_metadata -1 tiles-demo.mp4

ffmpeg -i source.mp4 -map 0:v:0 -an \
  -vf 'fps=30,scale=1512:982:flags=lanczos,setsar=1' \
  -c:v libvpx-vp9 -threads 5 -b:v 0 -crf 32 -row-mt 1 -cpu-used 3 \
  -pix_fmt yuv420p -map_metadata -1 tiles-demo.webm

ffmpeg -i source.mp4 -frames:v 1 \
  -vf 'scale=1512:982:flags=lanczos,setsar=1' \
  -c:v libwebp -quality 82 -map_metadata -1 tiles-demo-poster.webp
```

Append the first eight SHA-256 characters to each filename and put the files in `static/`. Update the paths and dimensions in `src/lib/components/HomeHeroVideo.svelte`. Keep files still used by other pages, including the earlier demo in `src/lib/own-your-ai-draft-talk.ts`.

## Browser checks

Check the poster, playback, seeking and full screen on desktop and mobile. At 390 px wide, the frame should be 342 × 239 px with 24 px side gutters. On shorter phones, the page should scroll to show the whole player. Block the MP4 to check WebM playback, then block both sources and confirm that retry works after restoring access.
