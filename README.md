# 9 Houses Away 🎄

A personalised, interactive Christmas storybook website created by a younger sister for her older sister — starring **CAW-CAW**, an overconfident cartoon crow detective wearing a red Santa hat.

**Live site (GitHub Pages):** https://dhavaleswarapu-meenakshi.github.io/9-houses-away/

Everything runs **100% locally** using plain HTML5, CSS3, and vanilla JavaScript. There are no frameworks, no paid APIs, no accounts, and no external dependencies required.

## Project Structure

```text
9-houses-away/
├── assets/
│   ├── bouquet-closed.svg
│   ├── bouquet-open.svg
│   ├── christmas-tree.svg
│   ├── crow-celebrate.svg
│   ├── crow-confused.svg
│   ├── crow-embarrassed.svg
│   ├── crow-excited.svg
│   ├── crow-idle.svg
│   ├── crow-suspicious.svg
│   ├── crow-wallet.svg
│   └── scene-hills.svg
├── index.html          # Zero-budget intro, storybook scenes, Secret Christmas Room & final letter
├── script.js           # Music engine, cartoon crow voice, quizzes, detective game & 5 gifts
├── style.css           # Deep green, cream, red & gold festive theme & responsive layouts
└── README.md
```

## How to Run Locally

1. Keep `index.html`, `style.css`, `script.js`, and the `assets/` folder together in the same root directory.
2. Double-click **`index.html`** to open it in any modern browser (Chrome, Edge, Safari, Firefox, or Android Chrome).
3. Start from **The Zero-Budget Christmas Project** screen and click **ENTER AT YOUR OWN RISK 😂** — gentle original Christmas bell music starts automatically after this first click (respecting browser autoplay rules) and takes you into the welcome screen.
4. Top-right controls:
   - **♪** — Toggle gentle background Christmas music (saved independently).
   - **🗣️** — Toggle CAW-CAW's built-in browser voice (`SpeechSynthesis`; uses the closest cheerful higher-pitched English voice available on the device and gracefully falls back if unsupported). Every key speech bubble also has a **🔊** button to replay that line.
   - **↺** — Restart the adventure from the beginning with a confirmation prompt.

## What's Inside

- **Zero-Budget Christmas Intro** — Animated `₹5000` → `₹0` counter, floating decorations, and CAW-CAW inspecting an empty wallet before entering the welcome screen.
- **Opening & First Surprises** — Welcome screen, dispatch note, Christmas Subscription membership card, and the 5-question Caw-Caw Challenge.
- **Detective Mystery** — Three solvable clues (`Bookshelf` → `Christmas lights` → `Christmas tree`) with funny hints and retries.
- **Secret Christmas Room** — Illustrated room with a bookshelf, snowy window, glowing fireplace, twinkling garlands, decorated Christmas tree, and a wandering interactive **CAW-CAW**. Five hidden gifts:
  1. **Wrapped Flower Bouquet** (near the bookshelf) — blooms open with a sweet message.
  2. **The Official Caw-Caw Awards** (near the tree) — 6 affectionate, personality-based awards presented one by one.
  3. **The Caw-Caw Personality Quiz** (near the window) — 6-question quiz with scoring, retake, and `100%` sister compatibility finale.
  4. **Open When... Letter Box** (near the fireplace) — 5 animated sealed envelopes.
  5. **Mysterious Box** (near the tree) — 3-decision suspense story that unlocks the **Official Movie Night Invitation** after the plot twist.
- **Final Glowing Star & Poem** — Unlocks only after all five gifts are opened, leading to the final personal poem and closing celebration.

## How to Add Personal Photographs Later (Optional)

The website looks complete without personal photographs. If you ever want to add your own later:
1. Place image files inside `assets/` (for example: `assets/photo-1.jpg`).
2. Add a relative `<img>` inside `index.html` (e.g., inside `#scene-closing` or `.parchment-letter`) with clean rounded border styling in `style.css`.

## GitHub Pages Deployment

This repository is structured for **GitHub Pages** serving from the repository root:
1. Keep `index.html`, `style.css`, `script.js`, `README.md`, and `assets/` at the **root** of the `main` branch (not inside a subfolder).
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, then click **Save**.
4. Your site will be published at: **https://dhavaleswarapu-meenakshi.github.io/9-houses-away/**
