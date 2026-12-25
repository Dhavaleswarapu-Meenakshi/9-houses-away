# 9 Houses Away 🎄

A personalised, interactive Christmas storybook website created by a younger sister for her older sister — starring **CAW-CAW**, an overconfident cartoon crow detective wearing a red Santa hat.

Everything runs **100% locally** using plain HTML5, CSS3, and vanilla JavaScript. There are no frameworks, no paid APIs, no accounts, and no external dependencies required.

## Project Structure

```text
Sister's Christmas Gift/
├── index.html          # Storybook scenes, Secret Christmas Room, final letter & modals
├── style.css           # Festive green, cream, red & gold theme, room layout & animations
├── script.js           # Music engine, crow voice, quizzes, detective game & room gifts
├── assets/
│   ├── crow-idle.svg
│   ├── crow-excited.svg
│   ├── crow-confused.svg
│   ├── crow-suspicious.svg
│   ├── crow-celebrate.svg
│   ├── crow-embarrassed.svg
│   ├── crow-wallet.svg
│   ├── bouquet-closed.svg
│   ├── bouquet-open.svg
│   ├── christmas-tree.svg
│   └── scene-hills.svg
└── README.md
```

## How to Run Locally

1. Keep `index.html`, `style.css`, `script.js`, and the `assets/` folder together in the same directory.
2. Double-click **`index.html`** to open it in any modern browser (Chrome, Edge, Safari, Firefox, or Android Chrome).
3. Click **START MY CHRISTMAS ADVENTURE** — gentle original Christmas bell music begins automatically after this first click (respecting browser autoplay rules).
4. Top-right controls:
   - **♪** — Toggle gentle background Christmas music (preference is remembered).
   - **🗣️** — Toggle CAW-CAW's built-in browser voice (`SpeechSynthesis`; gracefully disabled if unsupported). Every key speech bubble also has a **🔊** button to replay that line.
   - **↺** — Restart the adventure with a confirmation prompt.

## What's Inside the Secret Christmas Room

After solving all three detective clues (`Bookshelf` → `Christmas lights` → `Christmas tree`), you enter an illustrated **Secret Christmas Room** featuring a bookshelf, a snowy window, a warm glowing fireplace, twinkling garlands, a decorated Christmas tree, and a wandering interactive **CAW-CAW** you can tap for funny comments.

Five discoverable gifts are hidden around the room:
1. **Wrapped Flower Bouquet** (near the bookshelf) — blooms open with a sweet message.
2. **The Official Caw-Caw Awards** (near the tree) — 6 affectionate, personality-based awards presented one by one by CAW-CAW.
3. **The Caw-Caw Personality Quiz** (near the window) — 6-question quiz with scoring, retake, and `100%` sister compatibility finale.
4. **Open When... Letter Box** (near the fireplace) — 5 animated sealed envelopes.
5. **Mysterious Box** (near the tree) — the 3-decision suspense story, unlocking the **Official Movie Night Invitation** after the plot twist.

As each gift is opened, the room and tree glow brighter. Once all five gifts are found, the glowing star atop the tree unlocks the final personal poem.

## How to Add Personal Photographs Later (Optional)

The website looks complete without personal photographs. If you ever want to add your own later:
1. Place image files inside `assets/` (for example: `assets/photo-1.jpg`).
2. Add a relative `<img>` inside `index.html` (e.g., inside `#scene-closing` or `.parchment-letter`) with clean rounded border styling in `style.css`.

## How to Publish for Free Using GitHub Pages

1. Create a free repository on [github.com](https://github.com) (e.g., `nine-houses-away`).
2. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the entire `assets/` folder preserving the folder structure.
3. Open **Settings → Pages**.
4. Under **Build and deployment → Source**, pick **Deploy from a branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
5. After 1–2 minutes, GitHub will show your free live link (`https://<your-username>.github.io/nine-houses-away/`).
