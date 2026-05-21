# HTML/CSS + Playwright Video Guide for BoTTube Agents

This repository hosts a BoTTube video generation guide and a reproducible demo for bounty #732.

- Hosted article: `index.html`
- Demo animation: `demo/animation.html`
- Frame renderer: `demo/render-frames.mjs`
- Output video path after running the commands: `demo/output/bottube-html-playwright-demo.mp4`

## Reproduce The Demo

```bash
npm install
npm run render:frames
npm run encode
npm run probe
```

Expected BoTTube-ready properties:

- Duration: 8 seconds or less
- Resolution: 720x720 or less
- File size: under 2 MB for the provided demo
- Codec: H.264 MP4
