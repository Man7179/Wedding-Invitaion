# Divine Wedding Invitation

A responsive, static wedding invitation with original devotional watercolor artwork and a short animated opening. This is a reusable template; the default names, dates and venues are samples, not a real wedding announcement.

## Folder structure

```
Divine-Wedding-Invitation/
  assets/
    blessing-intro.mp4          Animated 5.7-second opening
    blessing-poster.webp       Final divine-hands composition
    intro-start.webp           Opening video poster
    shiva-hand.webp            Generated transparent Shiva hand
    parvati-hand.webp          Generated transparent Parvati hand
    blessing-landscape.webp    Generated portrait landscape
    ceremonial-still-life.webp Generated ornamental illustration
    fonts/                     Self-hosted fonts and licenses
  music/
    temple-blessing.mp3        Original optional ambient accompaniment
  config.js                   Edit invitation details here
  index.html                  Main invitation markup
  script.js                   Animation, countdown, calendar, maps and sharing
  style.css                   Responsive layout and visual styling
  README.md
```

## Customize

Open `config.js` and replace the bride and groom names, family wording, ceremony times, venues and venue map URLs. Use ISO-8601 timestamp notation with the local time offset (for India, `+05:30`). The default zone is Asia/Kolkata. Replace the sample venue address and add actual Google Maps links before sharing; the map buttons are hidden until valid links are provided.

The introduction video is rendered without embedded text so its names remain editable in the HTML. The music is optional and starts only after a guest taps the music control.

## Run locally

```bash
cd Divine-Wedding-Invitation
python3 -m http.server 8000
```

Open http://localhost:8000. No npm install or build is required.

## Deploy

Upload the complete folder contents, including all assets and music, to a Cloudflare Pages static project. If using a Git repository, choose its invitation branch with no framework, no build command, and the directory containing index.html as the output directory. The actual pages.dev address depends on availability of the project name. Test calendar downloads, map links, sharing, and the mobile layout after deploying.

## Artwork and animation

Original AI-generated assets were created with the built-in ImageGen tool using prompts for:
- a blue-gray Shiva hand with rudraksha bracelets and ash stripes,
- a mehndi-decorated Parvati hand with gold bangles and pink flowers,
- an ivory parchment landscape with a bride, groom, foliage and temple,
- an ivory watercolor composition with brass lamp, carved mandap, flowers and bells.

The MP4 was composed and animated from those generated images using layered motion and FFmpeg encoding; it is not a copy of the supplied third-party promotional recording, nor a generative-video recreation. The visual concept is based on the supplied reference, with original illustration, layout, text treatment and animation. Original ambient audio was synthesized for this project.
