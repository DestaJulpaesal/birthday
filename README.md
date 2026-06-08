# 🌹 Birthday Website — Project Structure

## Folder Structure

```
birthday-site/
│
├── index.html                  ← Landing page (start here)
│
├── pages/                      ← Inner pages
│   ├── journey.html            ← Our story timeline
│   ├── gallery.html            ← Photo & video gallery
│   ├── letter.html             ← Secret love letter + 100 reasons
│   └── finale.html             ← Birthday celebration (fireworks, confetti)
│
├── css/
│   ├── global.css              ← Variables, reset, nav, buttons, shared
│   ├── landing.css             ← Hero, countdown, music player, reasons marquee
│   ├── pages.css               ← Timeline, gallery, letter, finale layouts
│   └── extras.css              ← Chapter cards, polaroids, video grid, finale extras
│
├── js/
│   ├── utils.js                ← Shared helpers (used by ALL pages — load first)
│   ├── theme.js                ← Dark/light mode toggle + localStorage
│   ├── loading.js              ← Animated loading screen
│   ├── particles.js            ← Canvas floating particles background
│   ├── nav.js                  ← Sticky nav, mobile menu, progress bar
│   ├── countdown.js            ← Birthday countdown timer
│   ├── music-player.js         ← Playlist player (add audio files in here)
│   ├── reasons.js              ← 100 reasons data + marquee + grid renderer
│   ├── landing.js              ← GSAP hero, floating hearts, page transitions
│   ├── journey.js              ← Timeline GSAP, stat counters, card 3D tilt
│   ├── gallery.js              ← Gallery data, masonry render, lightbox, filters
│   ├── letter.js               ← Envelope open animation, letter reveal
│   ├── confetti.js             ← Canvas confetti particle system
│   ├── fireworks.js            ← Canvas fireworks rocket system
│   └── finale.js               ← Cake click, wishes carousel, all celebrations
│
└── assets/
    ├── images/                 ← Add your photos here (jpg, webp, png)
    ├── audio/                  ← Add music files here (mp3, ogg)
    └── videos/                 ← Add video clips here (mp4, webm)
```

## Script Load Order (per page)

All pages must load scripts in this order:
1. utils.js       ← foundation, must be first
2. theme.js
3. loading.js
4. particles.js
5. nav.js
6. [page-specific scripts]

## How to Customise

### Change Her Name
In `index.html` find `id="hero-name"` and edit the text.
Or set it in JS: `window.utils.store.set('birthday-name', 'Her Name')`

### Add Real Photos
In `js/gallery.js` → `GALLERY_DATA` array, set `src: '../assets/images/yourphoto.jpg'`

### Add Music
In `js/music-player.js` → `PLAYLIST` array, set `src: 'assets/audio/song.mp3'`

### Change Birthday Date
In `js/countdown.js` → change `BIRTHDAY` to: `new Date(2025, 6, 15)` (year, month-1, day)

### Edit the Letter
In `pages/letter.html` → find `.letter-body` section and edit the paragraphs.

### Edit 100 Reasons
In `js/reasons.js` → edit the `window.REASONS` array (100 objects with icon + text).

### Edit Birthday Wishes
In `js/finale.js` → edit the `WISHES` array.
