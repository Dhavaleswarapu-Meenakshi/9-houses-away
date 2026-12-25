/* ===================================================================
   9 HOUSES AWAY — Interactive Christmas Storybook Logic
   100% vanilla JavaScript · Works completely offline
   Includes: Original Web Audio Christmas music, optional SpeechSynthesis
   voice for CAW-CAW, interactive Secret Christmas Room & 5 unique gifts
=================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "nine_houses_away_caw_caw_v4";
  const PREFS_KEY = "nine_houses_away_prefs_v1";

  const CROW = {
    idle: "assets/crow-idle.svg",
    excited: "assets/crow-excited.svg",
    confused: "assets/crow-confused.svg",
    suspicious: "assets/crow-suspicious.svg",
    celebrate: "assets/crow-celebrate.svg",
    embarrassed: "assets/crow-embarrassed.svg",
    wallet: "assets/crow-wallet.svg"
  };

  /* -------------------------------------------------------------------
     CONTENT DATA
  ------------------------------------------------------------------- */
  const CHALLENGE_QUESTIONS = [
    {
      q: "Q1. What is Caw-Caw's favourite activity when she gets free time?",
      options: [
        "Going on an adventure.",
        "Scrolling on her phone.",
        "Solving world problems.",
        "Cleaning the entire house."
      ],
      responses: [
        "Bold answer. An adventure… straight to the sofa with a phone in hand.",
        "Confirmed. My research department spotted you scrolling before you even finished reading this question.",
        "Very noble. Right after checking just one more video, probably.",
        "Impressive! I will believe it when I see it with my own tiny crow eyes."
      ]
    },
    {
      q: "Q2. What happens when someone disturbs Caw-Caw while she is relaxing?",
      options: [
        "She gives a motivational speech.",
        "She calmly explains everything.",
        "Depends on her mood. Proceed carefully.",
        "She disappears into another dimension."
      ],
      responses: [
        "A speech, yes. Whether it is motivational depends heavily on the weather.",
        "Extremely polite answer. My field notes suggest keeping snacks nearby just in case.",
        "Wise choice. Even trained Christmas detectives check the mood barometer first.",
        "Accurate. One second she is there, the next second… pure silence."
      ]
    },
    {
      q: "Q3. What is Caw-Caw's secret superpower?",
      options: [
        "Taking responsibility.",
        "Taking care of everyone.",
        "Making sensible decisions.",
        "All of the above."
      ],
      responses: [
        "Definitely! Though I suspect the other two options are also secretly true.",
        "Heartwarming and factual. Even a cheeky crow respects that.",
        "True. Someone around here has to balance out your younger sister's ideas.",
        "Correct on every level. Officially certified by Detective CAW-CAW."
      ]
    },
    {
      q: "Q4. What should someone do when Caw-Caw says she is not in a good mood?",
      options: [
        "Start an argument.",
        "Respect her space.",
        "Ask 100 questions.",
        "Play loud music."
      ],
      responses: [
        "Dangerous strategy. I cannot legally advise this move.",
        "A+ wisdom. Respecting space keeps everyone safe and happy.",
        "Classic younger-sister technique. Effective at losing privileges quickly.",
        "Only if you want to test how fast a crow can fly out the window."
      ]
    },
    {
      q: "Q5. Who is responsible for disturbing Caw-Caw's peaceful life?",
      options: [
        "Nobody.",
        "Random people.",
        "Her favourite younger sister.",
        "A mysterious crow."
      ],
      responses: [
        "Nice try. Someone definitely keeps calling and stealing your snacks.",
        "A convenient alibi, though the evidence points much closer to home.",
        "Case closed! Honest answers get bonus detective points.",
        "Hey! I am offended. Mostly because you are only half wrong."
      ]
    }
  ];

  const DETECTIVE_CLUES = [
    {
      title: "Clue 1 of 3",
      riddle: "I am not a person, but I have many pages. You may visit me when you want to read, learn or escape into another world.",
      options: ["Bookshelf", "Kitchen", "Garden"],
      answer: 0,
      hint: "Close, detective, but I suspect you are looking for snacks instead of pages. Try again!",
      success: "CAWW CAWW! Brilliant! I knew you could do it. I definitely did not need help."
    },
    {
      title: "Clue 2 of 3",
      riddle: "I can make a room brighter, especially during Christmas. I look beautiful when the lights are glowing.",
      options: ["Shoes", "Christmas lights", "Water bottle"],
      answer: 1,
      hint: "Hmm… neither shoes nor water bottles sparkle on a Christmas evening. Take another look!",
      success: "CAWW CAWW! Brilliant! Behind the glowing Christmas lights, there is a golden clue pointing onward!"
    },
    {
      title: "Clue 3 of 3",
      riddle: "I am where Christmas surprises wait, wrapped in colourful paper, usually beneath something decorated with lights.",
      options: ["Bathroom", "Dining chair", "Christmas tree"],
      answer: 2,
      hint: "I checked the bathroom once. Only soap there. Look somewhere much more festive!",
      success: "CASE SOLVED! Follow me straight into the secret Christmas room!"
    }
  ];

  // Updated: 6 personalised, affectionate awards (no household-management assumptions)
  const AWARDS = [
    {
      icon: "📱",
      title: "Professional Phone Scroller Award.",
      note: "For heroic dedication to discovering 'just one more thing' to scroll through during every free minute.",
      crowComment: "After extensive observation, I can confirm your thumb has Olympic-level stamina."
    },
    {
      icon: "🏅",
      title: "Most Patient Sister Award for tolerating her annoying younger sister.",
      note: "For keeping your calm through random interruptions, dramatic stories, and daily nonsense.",
      crowComment: "Honestly, scientists are still studying how your patience stays intact. Impressive work."
    },
    {
      icon: "💡",
      title: "Best Advice Giver Award.",
      note: "For offering calm, sensible, spot-on guidance — even when someone takes a while to listen.",
      crowComment: "I once asked you for advice about stealing snacks. You wisely told me no. Respect."
    },
    {
      icon: "✨",
      title: "Quiet but Powerful Personality Award.",
      note: "For having a calm presence that somehow makes everything feel steadier the moment you walk in.",
      crowComment: "No loud speeches needed. Everyone simply listens when Caw-Caw speaks. Take notes, world."
    },
    {
      icon: "❤️",
      title: "Lifetime Achievement Award for Taking Care of Me.",
      note: "For always looking out for your younger sister in countless quiet, thoughtful ways.",
      crowComment: "My detective investigation confirms: you are genuinely wonderful at this. Zero doubts."
    },
    {
      icon: "👑",
      title: "The Caw-Caw Special Award for Being My Favourite Person to Annoy.",
      note: "The highest honour in the entire neighbourhood. Irreplaceable, permanent, and deeply loved.",
      crowComment: "CAWW CAWW! Nobody else even qualified for this trophy. Congratulations, legend!"
    }
  ];

  const PERSONALITY_QUIZ = [
    {
      q: "1. What is the most likely thing Caw-Caw is doing right now?",
      options: [
        "Opening this surprise with a suspicious smile.",
        "Thinking about snacks.",
        "Wondering what the crow is up to next.",
        "All of the above."
      ],
      best: 3,
      reply: "Multitasking legend. All clues point to yes."
    },
    {
      q: "2. Who is more likely to disturb the other's peace?",
      options: [
        "Her younger sister, undeniably.",
        "Caw-Caw (rare event).",
        "Both take turns equally.",
        "A passing crow."
      ],
      best: 0,
      reply: "The record books agree unanimously."
    },
    {
      q: "3. Who is more responsible?",
      options: [
        "Caw-Caw, by a comfortable mile.",
        "Her younger sister on a good Tuesday.",
        "Whoever remembers where the keys are.",
        "No comment."
      ],
      best: 0,
      reply: "A well-earned victory for team responsibility."
    },
    {
      q: "4. Who gives better advice?",
      options: [
        "Caw-Caw — calm, thoughtful, accurate.",
        "The crow (do not trust the crow).",
        "Her younger sister when motivated.",
        "A coin flip."
      ],
      best: 0,
      reply: "Wise choice. Please never ask the crow for life advice."
    },
    {
      q: "5. Who is more likely to start an argument over something silly?",
      options: [
        "Her younger sister (for entertainment).",
        "Both, when hungry.",
        "Nobody, we are peaceful angels.",
        "Definitely over the last snack."
      ],
      best: 0,
      reply: "Snack disputes are strictly protected under family law."
    },
    {
      q: "6. Who is more likely to tolerate the other's nonsense?",
      options: [
        "Caw-Caw — elite patience level.",
        "Both, because sisters have no escape.",
        "Only if coffee is involved.",
        "The crow refuses to comment."
      ],
      best: 0,
      reply: "True sisterhood right there. Respect."
    }
  ];

  const OPEN_WHEN_ITEMS = [
    {
      key: "bored",
      title: "Open when you're bored.",
      message: "Congratulations! You have successfully unlocked another activity: bothering your favourite younger sister. CAWW CAWW!"
    },
    {
      key: "laugh",
      title: "Open when you need a laugh.",
      message: "Remember, you are a responsible adult. But that doesn't mean you cannot behave like a silly crow sometimes."
    },
    {
      key: "tired",
      title: "Open when you're tired.",
      message: "Take a break. You don't have to handle everything at once. Even the most responsible people deserve some rest."
    },
    {
      key: "encouragement",
      title: "Open when you need encouragement.",
      message: "You've handled so many things already. Trust yourself. You're doing better than you think."
    },
    {
      key: "miss",
      title: "Open when you miss your annoying sister.",
      message: "Distance update: still only 9 houses. No international travel required. 😂"
    }
  ];

  const STORY_STEPS = [
    {
      prompt: "It was a peaceful Christmas evening. Everything was normal. Until a strange sound came from somewhere nearby...",
      crowLine: "CAWW CAWW! I heard something. Should we investigate?",
      pose: "suspicious",
      choices: [
        {
          label: "Investigate immediately.",
          outcome: "You step forward bravely with a flashlight. A tiny shadow darts behind the curtain. Dramatic music intensifies (in the crow's head)."
        },
        {
          label: "Wait and observe.",
          outcome: "Smart move. You watch patiently from the sofa. Ten seconds later, a suspicious scratching sound echoes again from across the room."
        },
        {
          label: "Ask the crow to go first.",
          outcome: "CAW-CAW puffs out his feathers confidently, takes two tiny steps, hears a squeak, and immediately hides behind your shoulder."
        }
      ]
    },
    {
      prompt: "The mysterious noise grows slightly louder. The twinkling lights flicker softly against the wall. What is your next move?",
      crowLine: "Hold on! My detective instincts are tingling. Where do we check?",
      pose: "confused",
      choices: [
        {
          label: "Open the mysterious door.",
          outcome: "You creak the door open an inch… only to find a tidy hallway and a shiny glass mirror leaning against the wall."
        },
        {
          label: "Follow the strange sound.",
          outcome: "You tiptoe along the wall following a faint tapping sound. It leads directly beside a gleaming festive bauble near the corner."
        },
        {
          label: "Check behind the Christmas tree.",
          outcome: "You peek gently behind the pine branches. No footprints. Just a shiny oversized ornament swaying slightly."
        }
      ]
    },
    {
      prompt: "There it is — a dark, Santa-hat-wearing silhouette staring right back at you! Time for the final decision.",
      crowLine: "I have spotted the intruder! He looks extremely handsome and slightly suspicious!",
      pose: "suspicious",
      choices: [
        {
          label: "Reveal the hidden object.",
          outcome: "You shine the light straight ahead. The 'intruder' waves a tiny wing at the exact same moment CAW-CAW waves his."
        },
        {
          label: "Call for help.",
          outcome: "You call your younger sister for backup. She walks in, looks at the shiny surface for two seconds, and bursts out laughing."
        },
        {
          label: "Let the crow handle it.",
          outcome: "CAW-CAW charges forward with maximum bravado… and gently bonks his beak straight into his own reflection."
        }
      ]
    }
  ];

  const ROOM_CROW_QUIPS = [
    "CAWW CAWW! Stop poking the detective. I am supervising.",
    "I definitely remember where I hid the last gift… mostly.",
    "If you find snacks near the fireplace, please share.",
    "My Santa hat makes me 14% smarter. Fact.",
    "Look near the bookshelf, the window, the fireplace, and the tree!",
    "One crow's confusion is another crow's masterpiece."
  ];

  /* -------------------------------------------------------------------
     STATE & PREFERENCES
  ------------------------------------------------------------------- */
  const defaultState = () => ({
    scene: "budget",
    subClaimed: false,
    challengeDone: false,
    detectiveDone: false,
    detectiveClue: 0,
    presents: { 1: false, 2: false, 3: false, 4: false, 5: false },
    envelopesOpened: {},
    storyCompleted: false,
    movieStatus: "pending", // "pending" | "accepted" | "later"
    letterRead: false
  });

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage errors
    }
  }

  const saved = loadJSON(STORAGE_KEY, {});
  const base = defaultState();
  let state = {
    ...base,
    ...saved,
    presents: { ...base.presents, ...(saved.presents || {}) },
    envelopesOpened: { ...(saved.envelopesOpened || {}) }
  };

  let prefs = {
    musicOn: true,  // Preference remembered; playback only begins after user gesture
    voiceOn: true,
    ...loadJSON(PREFS_KEY, {})
  };

  function saveState() { saveJSON(STORAGE_KEY, state); }
  function savePrefs() { saveJSON(PREFS_KEY, prefs); }

  /* -------------------------------------------------------------------
     ORIGINAL GENTLE CHRISTMAS INSTRUMENTAL (Web Audio API)
     No external audio files or copyrighted recordings
  ------------------------------------------------------------------- */
  const MusicEngine = (() => {
    let ctx = null;
    let masterGain = null;
    let playing = false;
    let startedOnce = false;
    let timer = null;
    let idx = 0;

    // Gentle original music-box melody in C major / F major feel (freq, beats, bassFreq)
    const N = {
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
      C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, R: 0
    };

    const SONG = [
      // Phrase A (cheerful cozy bell motif)
      [N.E5, 1, N.C4], [N.D5, 0.5, 0], [N.C5, 0.5, 0], [N.G4, 1, N.E4], [N.C5, 1, 0],
      [N.A4, 1, N.F4], [N.C5, 1, 0], [N.B4, 1.5, N.G4], [N.R, 0.5, 0],
      [N.D5, 1, N.G4], [N.E5, 0.5, 0], [N.D5, 0.5, 0], [N.A4, 1, N.F4], [N.D5, 1, 0],
      [N.C5, 1.5, N.C4], [N.G4, 0.5, 0], [N.E4, 1, 0], [N.R, 1, 0],

      // Phrase B (warm gentle lift)
      [N.G4, 0.5, N.C4], [N.C5, 0.5, 0], [N.E5, 1, 0], [N.F5, 1, N.F4], [N.E5, 1, 0],
      [N.D5, 1, N.G4], [N.G5, 1, 0], [N.E5, 1.5, N.C4], [N.R, 0.5, 0],
      [N.F5, 1, N.F4], [N.E5, 0.5, 0], [N.D5, 0.5, 0], [N.C5, 1, N.G4], [N.B4, 1, 0],
      [N.C5, 2.5, N.C4], [N.R, 1.5, 0]
    ];

    const BEAT_MS = 520;

    function ensureAudio() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        ctx = new AC();
        masterGain = ctx.createGain();
        masterGain.gain.value = 0.16; // Keep background volume gentle & low
        masterGain.connect(ctx.destination);
      }
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return true;
    }

    function playBell(freq, durSec, vol = 0.16, type = "sine") {
      if (!freq || !ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const over = ctx.createOscillator();
      const g = ctx.createGain();
      const og = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      over.type = "triangle";
      over.frequency.setValueAtTime(freq * 2, now);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol, now + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(durSec * 1.8, 0.8));

      og.gain.setValueAtTime(0.0001, now);
      og.gain.linearRampToValueAtTime(vol * 0.12, now + 0.015);
      og.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(durSec, 0.4));

      osc.connect(g);
      over.connect(og);
      og.connect(g);
      g.connect(masterGain);

      osc.start(now);
      over.start(now);
      osc.stop(now + durSec * 1.9 + 0.15);
      over.stop(now + durSec * 1.1 + 0.15);
    }

    function step() {
      if (!playing || !prefs.musicOn) return;
      const [mel, beats, bass] = SONG[idx];
      const durSec = (beats * BEAT_MS) / 1000;
      if (mel) playBell(mel, durSec, 0.18, "sine");
      if (bass) playBell(bass, durSec * 2.2, 0.08, "triangle");
      idx = (idx + 1) % SONG.length;
      timer = setTimeout(step, beats * BEAT_MS);
    }

    function syncButton() {
      const btn = document.getElementById("btn-music");
      if (!btn) return;
      const active = prefs.musicOn && playing;
      btn.classList.toggle("is-on", active);
      btn.classList.toggle("is-off", !prefs.musicOn);
      btn.setAttribute("aria-pressed", String(prefs.musicOn));
    }

    return {
      startIfAllowed() {
        if (!prefs.musicOn) { syncButton(); return; }
        if (!ensureAudio()) return;
        startedOnce = true;
        if (playing) return;
        playing = true;
        clearTimeout(timer);
        step();
        syncButton();
      },
      toggle() {
        prefs.musicOn = !prefs.musicOn;
        savePrefs();
        if (prefs.musicOn) {
          if (!ensureAudio()) return;
          startedOnce = true;
          playing = true;
          clearTimeout(timer);
          step();
          showToast("Christmas music playing ♪");
        } else {
          playing = false;
          clearTimeout(timer);
          showToast("Christmas music muted");
        }
        syncButton();
      },
      sfx(kind) {
        if (!prefs.musicOn || !startedOnce || !ensureAudio()) return;
        if (kind === "click") playBell(520, 0.14, 0.11, "triangle");
        else if (kind === "correct") {
          playBell(523.25, 0.28, 0.14, "sine");
          setTimeout(() => playBell(783.99, 0.34, 0.14, "sine"), 85);
        } else if (kind === "wrong") {
          playBell(260, 0.22, 0.1, "triangle");
          setTimeout(() => playBell(215, 0.26, 0.09, "triangle"), 100);
        } else if (kind === "celebrate") {
          [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
            setTimeout(() => playBell(f, 0.52, 0.13, "sine"), i * 90);
          });
        } else if (kind === "locked") {
          playBell(310, 0.2, 0.09, "triangle");
        }
      },
      syncButton
    };
  })();

  /* -------------------------------------------------------------------
     CAW-CAW CARTOON VOICE ENGINE (Built-in SpeechSynthesis API)
     Prefers a naturally higher-pitched English voice with playful pitch
     (1.5–1.8 range) and cheerful rate (1.05–1.15), graceful fallback
  ------------------------------------------------------------------- */
  const CrowVoice = (() => {
    const supported = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
    let selectedVoice = null;
    let experienceStarted = false;
    let voiceReady = false;

    const PREFERRED_NAME_HINTS = [
      /samantha/i, /aria/i, /jenny/i, /zira/i, /neerja/i, /heera/i,
      /karen/i, /moira/i, /tessa/i, /fiona/i, /victoria/i, /susan/i,
      /google uk english female/i, /google us english/i, /female/i, /child/i, /junior/i
    ];

    function pickBestVoice() {
      if (!supported) return;
      const voices = window.speechSynthesis.getVoices() || [];
      if (!voices.length) return;
      voiceReady = true;

      const englishVoices = voices.filter(v => /^en\b/i.test(v.lang));
      const pool = englishVoices.length ? englishVoices : voices;

      // Score voices to pick the closest cheerful, higher-pitched English voice
      let best = null;
      let bestScore = -1;
      for (const v of pool) {
        let score = 0;
        if (/^en\b/i.test(v.lang)) score += 10;
        if (/en-IN|en-GB/i.test(v.lang)) score += 3;
        if (PREFERRED_NAME_HINTS.some(re => re.test(v.name))) score += 8;
        if (v.localService) score += 2;
        if (/male|david|mark|george|daniel|rishi|richard/i.test(v.name)) score -= 4;
        if (score > bestScore) {
          bestScore = score;
          best = v;
        }
      }
      selectedVoice = best || pool[0] || null;
    }

    if (supported) {
      pickBestVoice();
      if (typeof window.speechSynthesis.addEventListener === "function") {
        window.speechSynthesis.addEventListener("voiceschanged", pickBestVoice);
      } else if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = pickBestVoice;
      }
    }

    function shapeExpressiveText(text) {
      return String(text || "")
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
        .replace(/[""]/g, "")
        .replace(/₹\s*0/g, "zero rupees")
        // Subtle pauses for dramatic / comedic timing
        .replace(/\.\.\./g, ", ... ")
        .replace(/WAIT!\s*WAIT!\s*WAIT!/gi, "Wait! ... Wait! ... Wait!")
        .replace(/\s+/g, " ")
        .trim();
    }

    function syncButton() {
      const btn = document.getElementById("btn-voice");
      if (!btn) return;
      if (!supported) {
        btn.classList.add("is-off");
        btn.classList.remove("is-on");
        btn.title = "Voice not supported in this browser";
        btn.setAttribute("aria-pressed", "false");
        return;
      }
      btn.classList.toggle("is-on", prefs.voiceOn);
      btn.classList.toggle("is-off", !prefs.voiceOn);
      btn.setAttribute("aria-pressed", String(prefs.voiceOn));
    }

    return {
      unlockFromGesture() {
        experienceStarted = true;
        if (supported && !voiceReady) pickBestVoice();
      },
      speak(rawText, force = false) {
        if (!supported) return;
        // Avoid speaking before the visitor starts the experience (unless explicitly clicking Replay)
        if (!force && (!experienceStarted || !prefs.voiceOn)) return;
        const msg = shapeExpressiveText(rawText);
        if (!msg) return;
        try {
          // Cancel any previous utterance immediately so dialogue never overlaps
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(msg);
          if (!selectedVoice) pickBestVoice();
          if (selectedVoice) {
            u.voice = selectedVoice;
            u.lang = selectedVoice.lang || "en-US";
          } else {
            u.lang = "en-US";
          }
          // Cute playful cartoon pitch (1.5–1.8) & cheerful energetic rate (1.05–1.15)
          u.pitch = 1.62;
          u.rate = 1.09;
          u.volume = 0.88;
          window.speechSynthesis.speak(u);
        } catch {
          // Safely ignore speech errors
        }
      },
      stop() {
        if (supported) {
          try { window.speechSynthesis.cancel(); } catch {}
        }
      },
      toggle() {
        if (!supported) {
          showToast("Voice playback is not supported in this browser.");
          return;
        }
        prefs.voiceOn = !prefs.voiceOn;
        savePrefs();
        if (!prefs.voiceOn) {
          this.stop();
          showToast("CAW-CAW voice muted");
        } else {
          experienceStarted = true;
          showToast("CAW-CAW cartoon voice turned on");
          this.speak("CAWW CAWW! Cute voice online. Qualifications still pending!", true);
        }
        syncButton();
      },
      syncButton
    };
  })();

  // Bind inline replay voice buttons
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".speak-replay-btn");
    if (!btn) return;
    const id = btn.dataset.replayFrom;
    const el = id ? document.getElementById(id) : null;
    if (el) CrowVoice.speak(el.textContent, true);
  });

  /* -------------------------------------------------------------------
     SNOWFALL & CONFETTI
  ------------------------------------------------------------------- */
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  (function startSnow() {
    const canvas = document.getElementById("snow-canvas");
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0;
    const count = prefersReduced ? 16 : 48;
    const flakes = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    for (let i = 0; i < count; i++) {
      flakes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.2 + Math.random() * 2.8,
        vy: 0.35 + Math.random() * 0.85,
        vx: (Math.random() - 0.5) * 0.45,
        a: 0.28 + Math.random() * 0.48
      });
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy;
        f.x += f.vx;
        if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
        if (f.x < -6) f.x = w + 6;
        if (f.x > w + 6) f.x = -6;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(253, 248, 239, ${f.a})`;
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    frame();
  })();

  const Confetti = (() => {
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    const palette = ["#b22d37", "#f2cf78", "#245e43", "#fdf8ef", "#cf9933"];
    let w = 0, h = 0, pieces = [], raf = null;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    function burst(amount = 48, x = window.innerWidth / 2, y = window.innerHeight * 0.38) {
      const total = prefersReduced ? 12 : amount;
      for (let i = 0; i < total; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.5 + Math.random() * 6.5;
        pieces.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3.6,
          size: 4 + Math.random() * 5,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.22,
          color: palette[Math.floor(Math.random() * palette.length)],
          life: 1
        });
      }
      if (!raf) loop();
    }

    function loop() {
      ctx.clearRect(0, 0, w, h);
      pieces = pieces.filter(p => p.life > 0 && p.y < h + 20);
      for (const p of pieces) {
        p.vy += 0.14;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.life -= 0.013;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        ctx.restore();
      }
      if (pieces.length) raf = requestAnimationFrame(loop);
      else { ctx.clearRect(0, 0, w, h); raf = null; }
    }
    return { burst };
  })();

  /* -------------------------------------------------------------------
     TOAST
  ------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(msg, ms = 2600) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), ms);
  }

  /* -------------------------------------------------------------------
     SCENE NAVIGATION & PROGRESS
  ------------------------------------------------------------------- */
  const CHAPTER_NAMES = {
    budget: "Zero-Budget Report",
    opening: "Chapter 1 · Welcome",
    "intro-note": "Chapter 1 · First Note",
    subscription: "Surprise 1 · Subscription",
    challenge: "Surprise 2 · Challenge",
    "mystery-intro": "Surprise 3 · The Mystery",
    detective: "Detective Mission",
    tree: "Secret Christmas Room",
    letter: "Final Letter",
    closing: "Mission Complete"
  };

  function openedPresentCount() {
    return Object.values(state.presents).filter(Boolean).length;
  }

  function allPresentsOpened() {
    return openedPresentCount() === 5;
  }

  function updateHUD() {
    document.getElementById("chapter-pill").textContent = CHAPTER_NAMES[state.scene] || "Christmas Adventure";
    const progressWrap = document.getElementById("progress-wrap");
    const showProgress = state.scene === "tree" || state.scene === "letter" || state.scene === "closing";
    progressWrap.classList.toggle("visible", showProgress);
    progressWrap.classList.toggle("force-mobile", state.scene === "tree");

    const count = openedPresentCount();
    document.getElementById("progress-fill").style.width = `${(count / 5) * 100}%`;
    document.getElementById("progress-label").textContent =
      count === 5 ? "Star unlocked!" : `${count} / 5 gifts`;
  }

  function goToScene(name, speakLine = null) {
    document.querySelectorAll(".scene").forEach(sc => {
      sc.classList.remove("visible", "active");
    });
    const next = document.getElementById(`scene-${name}`);
    if (!next) return;
    next.classList.add("active");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => next.classList.add("visible"));
    });
    state.scene = name;
    saveState();
    updateHUD();
    if (name === "budget") {
      animateBudgetCounter();
    } else if (budgetTimer) {
      clearInterval(budgetTimer);
      budgetTimer = null;
    }
    if (name === "tree") {
      syncRoomUI();
      startCrowWandering();
    } else {
      stopCrowWandering();
    }
    if (speakLine) CrowVoice.speak(speakLine);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* -------------------------------------------------------------------
     TOP BAR CONTROLS (MUSIC, VOICE, RESTART)
  ------------------------------------------------------------------- */
  document.getElementById("btn-music").addEventListener("click", () => MusicEngine.toggle());
  document.getElementById("btn-voice").addEventListener("click", () => CrowVoice.toggle());

  const restartModal = document.getElementById("restart-modal");
  function openRestartConfirm() {
    restartModal.classList.add("open");
    requestAnimationFrame(() => restartModal.classList.add("visible"));
  }
  function closeRestartConfirm() {
    restartModal.classList.remove("visible");
    setTimeout(() => restartModal.classList.remove("open"), 240);
  }

  document.getElementById("btn-restart-open").addEventListener("click", openRestartConfirm);
  document.getElementById("btn-closing-restart").addEventListener("click", openRestartConfirm);
  document.getElementById("btn-restart-cancel").addEventListener("click", closeRestartConfirm);
  restartModal.addEventListener("click", e => {
    if (e.target === restartModal) closeRestartConfirm();
  });

  document.getElementById("btn-restart-confirm").addEventListener("click", () => {
    closeRestartConfirm();
    closePresentModal(true);
    CrowVoice.stop();
    state = defaultState();
    saveState();
    syncSubscriptionUI();
    challengeIdx = 0;
    renderChallenge();
    renderDetective();
    syncRoomUI();
    goToScene("budget");
    showToast("Adventure reset — ready for round two!");
  });

  /* -------------------------------------------------------------------
     STAGE 0: ZERO-BUDGET INTRO COUNTER & ENTRY BUTTON
  ------------------------------------------------------------------- */
  let budgetTimer = null;
  function animateBudgetCounter() {
    const el = document.getElementById("budget-counter");
    if (!el) return;
    clearInterval(budgetTimer);
    el.classList.remove("hit-zero");
    if (prefersReduced) {
      el.textContent = "₹0";
      el.classList.add("hit-zero");
      return;
    }
    let val = 5000;
    el.textContent = `₹${val}`;
    setTimeout(() => {
      budgetTimer = setInterval(() => {
        val = Math.max(0, val - Math.ceil(val * 0.22) - 45);
        el.textContent = `₹${val}`;
        if (val <= 0) {
          clearInterval(budgetTimer);
          el.textContent = "₹0";
          el.classList.add("hit-zero");
        }
      }, 65);
    }, 1150);
  }

  document.getElementById("btn-enter-risk").addEventListener("click", () => {
    const btn = document.getElementById("btn-enter-risk");
    const crowImg = document.getElementById("budget-crow-img");
    btn.disabled = true;

    CrowVoice.unlockFromGesture();
    MusicEngine.startIfAllowed(); // Start gentle Christmas music after first user gesture
    MusicEngine.sfx("celebrate");
    Confetti.burst(55);

    if (crowImg) {
      crowImg.src = CROW.celebrate;
      crowImg.classList.remove("crow-bob");
      crowImg.classList.add("crow-hop");
    }

    setTimeout(() => {
      goToScene("opening", document.getElementById("opening-crow-text").textContent);
      btn.disabled = false;
      if (crowImg) {
        crowImg.src = CROW.wallet;
        crowImg.classList.remove("crow-hop");
        crowImg.classList.add("crow-bob");
      }
    }, 780);
  });

  /* -------------------------------------------------------------------
     STAGE 1: OPENING -> INTRO NOTE -> SUBSCRIPTION
  ------------------------------------------------------------------- */
  document.getElementById("btn-start").addEventListener("click", () => {
    CrowVoice.unlockFromGesture();
    MusicEngine.startIfAllowed();
    MusicEngine.sfx("click");
    goToScene("intro-note", document.getElementById("intro-note-text").textContent);
  });

  document.getElementById("btn-to-subscription").addEventListener("click", () => {
    MusicEngine.sfx("click");
    syncSubscriptionUI();
    goToScene("subscription", document.getElementById("sub-crow-text").textContent);
  });

  function syncSubscriptionUI() {
    const card = document.getElementById("membership-card");
    const claimBtn = document.getElementById("btn-claim-sub");
    const nextBtn = document.getElementById("btn-sub-next");
    const crowImg = document.getElementById("sub-crow-img");
    const crowText = document.getElementById("sub-crow-text");

    if (state.subClaimed) {
      card.classList.add("claimed");
      claimBtn.classList.add("hidden");
      nextBtn.classList.remove("hidden");
      crowImg.src = CROW.celebrate;
      crowImg.classList.add("crow-hop");
      crowText.textContent = "\"Subscription officially claimed! No refunds, no escapes, CAWW CAWW!\"";
    } else {
      card.classList.remove("claimed");
      claimBtn.classList.remove("hidden");
      nextBtn.classList.add("hidden");
      crowImg.src = CROW.idle;
      crowImg.classList.remove("crow-hop");
      crowText.textContent = "\"I checked the fine print. There is genuinely no unsubscribe button.\"";
    }
  }

  document.getElementById("btn-claim-sub").addEventListener("click", () => {
    state.subClaimed = true;
    saveState();
    syncSubscriptionUI();
    MusicEngine.sfx("celebrate");
    Confetti.burst(55);
    CrowVoice.speak("Subscription officially claimed! No refunds, no escapes, CAWW CAWW!");
  });

  document.getElementById("btn-sub-next").addEventListener("click", () => {
    MusicEngine.sfx("click");
    challengeIdx = 0;
    renderChallenge();
    goToScene("challenge", document.getElementById("challenge-crow-text").textContent);
  });

  /* -------------------------------------------------------------------
     STAGE 3: THE CAW-CAW CHALLENGE (5 QUESTIONS)
  ------------------------------------------------------------------- */
  let challengeIdx = 0;

  function renderChallenge() {
    const box = document.getElementById("challenge-box");
    const crowImg = document.getElementById("challenge-crow-img");
    const crowText = document.getElementById("challenge-crow-text");

    if (challengeIdx >= CHALLENGE_QUESTIONS.length) {
      state.challengeDone = true;
      saveState();
      crowImg.src = CROW.celebrate;
      crowImg.classList.add("crow-hop");
      crowText.textContent = "\"Excellent. My research was accurate. I deserve a promotion.\"";
      CrowVoice.speak("Excellent. My research was accurate. I deserve a promotion.");

      box.innerHTML = `
        <div style="text-align:center;padding:8px 4px;">
          <span class="eyebrow">Investigation Complete</span>
          <h3 class="quiz-q" style="margin-top:8px;">Congratulations! You have successfully completed the Caw-Caw personality investigation.</h3>
          <p style="color:var(--ink-soft);margin-bottom:18px;">
            Results saved securely in CAW-CAW's secret detective folder (which is mostly snacks and guesses).
          </p>
          <div class="card-actions">
            <button type="button" class="btn btn-secondary" id="btn-replay-challenge">Replay Questions</button>
            <button type="button" class="btn btn-primary" id="btn-challenge-next">CONTINUE</button>
          </div>
        </div>
      `;
      document.getElementById("btn-replay-challenge").addEventListener("click", () => {
        challengeIdx = 0;
        renderChallenge();
      });
      document.getElementById("btn-challenge-next").addEventListener("click", () => {
        MusicEngine.sfx("click");
        goToScene("mystery-intro", document.getElementById("mystery-intro-text").textContent);
      });
      return;
    }

    const item = CHALLENGE_QUESTIONS[challengeIdx];
    crowImg.src = challengeIdx === 0 ? CROW.suspicious : CROW.idle;
    crowImg.classList.remove("crow-hop");
    crowText.textContent = challengeIdx === 0
      ? "\"Let's see how well you know yourself. Don't worry, I have conducted extensive research. Mostly by watching you use your phone.\""
      : "\"Take your time. I am taking very serious notes.\"";

    const keys = ["A", "B", "C", "D"];
    box.innerHTML = `
      <div class="quiz-meta">
        <span>Question ${challengeIdx + 1} of ${CHALLENGE_QUESTIONS.length}</span>
        <span>Research File #${challengeIdx + 1}</span>
      </div>
      <h3 class="quiz-q">${item.q}</h3>
      <div class="options-list" id="ch-opts"></div>
      <div class="feedback-banner hidden" id="ch-feedback"></div>
      <div class="card-actions hidden" id="ch-next-wrap">
        <button type="button" class="btn btn-primary" id="btn-ch-next">
          ${challengeIdx === CHALLENGE_QUESTIONS.length - 1 ? "See Research Results" : "Next Question"}
        </button>
      </div>
    `;

    const optsEl = document.getElementById("ch-opts");
    const fbEl = document.getElementById("ch-feedback");
    const nextWrap = document.getElementById("ch-next-wrap");

    item.options.forEach((txt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt-btn";
      btn.innerHTML = `<span class="opt-key">${keys[i]}</span><span></span>`;
      btn.lastChild.textContent = txt;
      btn.addEventListener("click", () => {
        Array.from(optsEl.children).forEach(b => {
          b.disabled = true;
          b.classList.remove("selected");
        });
        btn.classList.add("selected");
        fbEl.textContent = item.responses[i];
        fbEl.classList.remove("hidden");
        nextWrap.classList.remove("hidden");
        crowImg.src = CROW.excited;
        crowText.textContent = "\"Interesting answer. I shall add this to my extremely scientific investigation.\"";
        MusicEngine.sfx("correct");
      });
      optsEl.appendChild(btn);
    });

    document.getElementById("btn-ch-next").addEventListener("click", () => {
      MusicEngine.sfx("click");
      challengeIdx++;
      renderChallenge();
    });
  }

  /* -------------------------------------------------------------------
     STAGE 4 & 5: MYSTERY ANNOUNCEMENT & DETECTIVE CLUE GAME
  ------------------------------------------------------------------- */
  document.getElementById("btn-accept-case").addEventListener("click", () => {
    MusicEngine.sfx("click");
    renderDetective();
    goToScene("detective", "Read the clue carefully. My magnifying glass is warming up.");
  });

  function renderDetective() {
    const heading = document.getElementById("detective-heading");
    const story = document.getElementById("detective-story");
    const crowImg = document.getElementById("detective-crow-img");
    const crowText = document.getElementById("detective-crow-text");
    const body = document.getElementById("detective-body");

    for (let i = 0; i < 3; i++) {
      const step = document.getElementById(`clue-step-${i}`);
      step.classList.remove("active", "done");
      if (state.detectiveDone || i < state.detectiveClue) step.classList.add("done");
      else if (i === state.detectiveClue) step.classList.add("active");
    }

    if (state.detectiveDone) {
      heading.textContent = "CASE SOLVED!";
      story.textContent = "Every single clue led straight to a hidden room glowing with festive lights.";
      crowImg.src = CROW.celebrate;
      crowImg.classList.add("crow-hop");
      crowText.textContent = "\"WAIT! WAIT! WAIT! You didn't think that was the entire Christmas gift, did you?\"";

      body.innerHTML = `
        <div class="clue-panel" style="text-align:center;">
          <h3 class="quiz-q" style="color:var(--red-dark);margin-bottom:8px;">
            WAIT! WAIT! WAIT!
          </h3>
          <p style="color:var(--ink-soft);margin-bottom:18px;">
            Behind the glowing lights lies a secret Christmas room — and I have hidden five surprises inside it!
          </p>
          <button type="button" class="btn btn-primary btn-lg" id="btn-to-tree">
            ENTER THE SECRET CHRISTMAS ROOM
          </button>
        </div>
      `;
      document.getElementById("btn-to-tree").addEventListener("click", () => {
        MusicEngine.sfx("celebrate");
        Confetti.burst(65);
        goToScene(
          "tree",
          "CAWW CAWW! Case solved! Welcome to the secret Christmas room. I have hidden a few things here. Your job is to find them. My job is to supervise."
        );
      });
      return;
    }

    const clue = DETECTIVE_CLUES[state.detectiveClue];
    heading.textContent = clue.title;
    story.textContent = "Someone has hidden the special Christmas present. Three clues have been left behind. Follow them carefully and discover where the present is.";
    crowImg.src = CROW.suspicious;
    crowImg.classList.remove("crow-hop");
    crowText.textContent = "\"Read the clue carefully. My magnifying glass is warming up.\"";

    body.innerHTML = `
      <div class="clue-panel">
        <p class="clue-quote">"${clue.riddle}"</p>
        <div class="options-list" id="clue-opts"></div>
        <div class="feedback-banner hidden" id="clue-feedback"></div>
        <div class="card-actions hidden" id="clue-next-wrap">
          <button type="button" class="btn btn-primary" id="btn-clue-next">
            ${state.detectiveClue === 2 ? "OPEN THE SECRET ROOM" : "UNLOCK NEXT CLUE"}
          </button>
        </div>
      </div>
    `;

    const optsEl = document.getElementById("clue-opts");
    const fbEl = document.getElementById("clue-feedback");
    const nextWrap = document.getElementById("clue-next-wrap");

    clue.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt-btn";
      btn.innerHTML = `<span class="opt-key">${i + 1}</span><span></span>`;
      btn.lastChild.textContent = opt;
      btn.addEventListener("click", () => {
        if (i === clue.answer) {
          Array.from(optsEl.children).forEach(b => (b.disabled = true));
          btn.classList.add("correct");
          fbEl.className = "feedback-banner success";
          fbEl.textContent = clue.success;
          fbEl.classList.remove("hidden");
          nextWrap.classList.remove("hidden");
          crowImg.src = CROW.celebrate;
          crowText.textContent = "\"CAWW CAWW! Brilliant! I knew you could do it. I definitely did not need help.\"";
          MusicEngine.sfx("correct");
          Confetti.burst(38);
          CrowVoice.speak("CAWW CAWW! Brilliant! I knew you could do it. I definitely did not need help.");
        } else {
          btn.classList.add("wrong");
          fbEl.className = "feedback-banner error";
          fbEl.textContent = clue.hint;
          fbEl.classList.remove("hidden");
          crowImg.src = CROW.confused;
          crowText.textContent = "\"Incorrect! Hmm. That's embarrassing. Let us pretend that never happened.\"";
          MusicEngine.sfx("wrong");
          CrowVoice.speak("Incorrect! Hmm. That's embarrassing. Let us pretend that never happened.");
        }
      });
      optsEl.appendChild(btn);
    });

    document.getElementById("btn-clue-next").addEventListener("click", () => {
      MusicEngine.sfx("click");
      if (state.detectiveClue < 2) {
        state.detectiveClue++;
        saveState();
        renderDetective();
      } else {
        state.detectiveDone = true;
        saveState();
        MusicEngine.sfx("celebrate");
        renderDetective();
        CrowVoice.speak("WAIT! WAIT! WAIT! You didn't think that was the entire Christmas gift, did you?");
      }
    });
  }

  /* -------------------------------------------------------------------
     STAGE 6: SECRET CHRISTMAS ROOM, 5 GIFTS & WANDERING CAW-CAW
  ------------------------------------------------------------------- */
  let crowWanderTimer = null;
  let crowPos = 0;
  let crowTipTimer = null;

  function startCrowWandering() {
    stopCrowWandering();
    crowWanderTimer = setInterval(() => {
      const btn = document.getElementById("room-crow-btn");
      if (!btn || state.scene !== "tree") return;
      crowPos = (crowPos + 1) % 3;
      btn.classList.remove("pos-0", "pos-1", "pos-2");
      btn.classList.add(`pos-${crowPos}`);
    }, 7500);
  }

  function stopCrowWandering() {
    if (crowWanderTimer) {
      clearInterval(crowWanderTimer);
      crowWanderTimer = null;
    }
  }

  document.getElementById("room-crow-btn").addEventListener("click", () => {
    const quip = ROOM_CROW_QUIPS[Math.floor(Math.random() * ROOM_CROW_QUIPS.length)];
    const tip = document.getElementById("room-crow-tip");
    const sprite = document.getElementById("room-crow-sprite");
    tip.textContent = quip;
    tip.classList.remove("hidden");
    sprite.src = Math.random() > 0.45 ? CROW.excited : CROW.confused;
    MusicEngine.sfx("click");
    CrowVoice.speak(quip);
    clearTimeout(crowTipTimer);
    crowTipTimer = setTimeout(() => {
      tip.classList.add("hidden");
      sprite.src = allPresentsOpened() ? CROW.celebrate : CROW.idle;
    }, 3400);
  });

  function syncRoomUI() {
    const count = openedPresentCount();
    const unlocked = allPresentsOpened();

    // Progressive room & tree glow
    const room = document.getElementById("secret-room");
    room.classList.remove("glow-0", "glow-1", "glow-2", "glow-3", "glow-4", "glow-5");
    room.classList.add(`glow-${count}`);

    // Update each discoverable gift object
    const labelMap = {
      1: ["Bouquet", "Flowers ✓"],
      2: ["Tree Gift", "Awards ✓"],
      3: ["Window Gift", "Quiz ✓"],
      4: ["Letter Box", "Letters ✓"],
      5: ["Mystery Box", state.storyCompleted ? "Story+Movie ✓" : "Story ✓"]
    };

    for (let i = 1; i <= 5; i++) {
      const btn = document.getElementById(`present-btn-${i}`);
      const badge = document.getElementById(`pbadge-${i}`);
      const hint = document.getElementById(`phint-${i}`);
      const done = Boolean(state.presents[i]);
      btn.classList.toggle("opened", done);
      badge.textContent = done ? "✓" : (i === 5 ? "?" : "✦");
      hint.textContent = done ? labelMap[i][1] : labelMap[i][0];
    }

    // Update Bouquet image in the room when unwrapped!
    const bImg = document.getElementById("rg-bouquet-img");
    if (bImg) {
      bImg.src = state.presents[1] ? "assets/bouquet-open.svg" : "assets/bouquet-closed.svg";
    }

    // Star & Crow commentary
    const starBtn = document.getElementById("btn-final-star");
    const starTag = document.getElementById("star-tag");
    const treeCrowImg = document.getElementById("tree-crow-img");
    const treeCrowText = document.getElementById("tree-crow-text");
    const roomCrowSprite = document.getElementById("room-crow-sprite");
    const finaleBtn = document.getElementById("btn-goto-finale");

    starBtn.classList.toggle("locked", !unlocked);
    starBtn.classList.toggle("unlocked", unlocked);

    if (unlocked) {
      starTag.textContent = "Click the Star!";
      treeCrowImg.src = CROW.celebrate;
      roomCrowSprite.src = CROW.celebrate;
      treeCrowText.textContent = "\"CAWW CAWW! All presents delivered. I think I deserve a holiday now. But wait... I have one final message for you.\"";
    } else {
      starTag.textContent = `Locked · ${count} / 5`;
      treeCrowImg.src = count === 0 ? CROW.excited : CROW.idle;
      roomCrowSprite.src = CROW.idle;
      treeCrowText.textContent = count === 0
        ? "\"CAWW CAWW! Case solved! Welcome to the secret Christmas room. I have hidden a few things here. Your job is to find them. My job is to supervise.\""
        : `"One present opened! My delivery performance is outstanding. ${5 - count} more hidden ${5 - count === 1 ? "gift" : "gifts"} left in the room!"`;
    }

    finaleBtn.classList.toggle("hidden", !state.letterRead);
    updateHUD();
  }

  document.querySelectorAll(".room-gift").forEach(btn => {
    btn.addEventListener("click", () => openGift(Number(btn.dataset.present)));
  });

  document.getElementById("btn-final-star").addEventListener("click", () => {
    if (!allPresentsOpened()) {
      const left = 5 - openedPresentCount();
      MusicEngine.sfx("locked");
      showToast(`Find ${left} more hidden ${left === 1 ? "gift" : "gifts"} in the room to unlock the star!`);
      return;
    }
    state.letterRead = true;
    saveState();
    MusicEngine.sfx("celebrate");
    Confetti.burst(75);
    goToScene("letter", document.getElementById("letter-crow-text").textContent);
  });

  document.getElementById("btn-revisit-sub").addEventListener("click", () => {
    syncSubscriptionUI();
    goToScene("subscription");
  });

  document.getElementById("btn-revisit-challenge").addEventListener("click", () => {
    challengeIdx = 0;
    renderChallenge();
    goToScene("challenge");
  });

  document.getElementById("btn-goto-finale").addEventListener("click", () => goToScene("closing"));

  /* -------------------------------------------------------------------
     GIFT MODAL FRAMEWORK (With Unique Animation Per Gift!)
  ------------------------------------------------------------------- */
  const presentModal = document.getElementById("present-modal");
  const modalCard = document.getElementById("present-modal-card");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");

  function openPresentModal(eyebrow, title, animClass = "") {
    modalEyebrow.textContent = eyebrow;
    modalTitle.textContent = title;
    modalBody.innerHTML = "";
    modalCard.className = "modal-card" + (animClass ? ` ${animClass}` : "");
    presentModal.classList.add("open");
    requestAnimationFrame(() => presentModal.classList.add("visible"));
    document.body.style.overflow = "hidden";
  }

  function closePresentModal(skipCelebrate = false) {
    const wasOpen = presentModal.classList.contains("open");
    presentModal.classList.remove("visible");
    setTimeout(() => {
      presentModal.classList.remove("open");
      if (!restartModal.classList.contains("open")) document.body.style.overflow = "";
    }, 240);
    if (wasOpen && !skipCelebrate) {
      syncRoomUI();
      if (allPresentsOpened() && !state.letterRead) {
        MusicEngine.sfx("celebrate");
        Confetti.burst(75);
        showToast("✨ The golden star atop the tree is glowing! Click it!", 3800);
        CrowVoice.speak("CAWW CAWW! All presents delivered. I think I deserve a holiday now. But wait... I have one final message for you.");
      }
    }
  }

  document.getElementById("btn-modal-close").addEventListener("click", () => closePresentModal());
  document.getElementById("btn-modal-done").addEventListener("click", () => closePresentModal());
  presentModal.addEventListener("click", e => {
    if (e.target === presentModal) closePresentModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (presentModal.classList.contains("open")) closePresentModal();
      else if (restartModal.classList.contains("open")) closeRestartConfirm();
    }
  });

  function openGift(num) {
    const firstTime = !state.presents[num];
    state.presents[num] = true;
    saveState();
    syncRoomUI();
    MusicEngine.sfx("celebrate");
    Confetti.burst(firstTime ? 48 : 22);

    if (firstTime && openedPresentCount() < 5) {
      CrowVoice.speak("One present opened! My delivery performance is outstanding.");
    }

    if (num === 1) renderBouquetGift();
    if (num === 2) renderAwardsGift();
    if (num === 3) renderPersonalityQuizGift();
    if (num === 4) renderOpenWhenGift();
    if (num === 5) renderStoryAndMovieGift();
  }

  /* -------------------------------------------------------------------
     GIFT 1: FLOWER BOUQUET (Near Bookshelf)
  ------------------------------------------------------------------- */
  function renderBouquetGift() {
    openPresentModal("Gift 1 · Near the Bookshelf", "A Little Bouquet For You", "anim-bouquet");
    modalBody.innerHTML = `
      <div class="bouquet-reveal">
        <img src="assets/bouquet-open.svg" alt="Colourful unwrapped flower bouquet" class="bouquet-hero-img" />
        <p class="bouquet-msg">
          "Flowers for someone who deserves a little extra happiness. No special occasion required. Just because you're you. ❤️"
        </p>
        <div class="mascot-row compact" style="justify-content:center;">
          <img src="${CROW.excited}" alt="CAW-CAW delivering flowers" class="crow-xs" />
          <div class="speech-bubble" style="max-width:340px;">
            <span class="speaker-tag">CAW-CAW</span>
            <p>"I carried these all the way from the bookshelf. Only lost two petals. Professional delivery!"</p>
          </div>
        </div>
      </div>
    `;
  }

  /* -------------------------------------------------------------------
     GIFT 2: THE OFFICIAL CAW-CAW AWARDS (6 NEW PERSONALITY AWARDS)
  ------------------------------------------------------------------- */
  function renderAwardsGift() {
    openPresentModal("Gift 2 · Near the Christmas Tree", "The Official Caw-Caw Awards", "anim-awards");
    let idx = 0;
    let showAll = false;

    function draw() {
      if (showAll) {
        modalBody.innerHTML = `
          <div class="mascot-row compact">
            <img src="${CROW.celebrate}" alt="CAW-CAW presenting all awards" class="crow-xs" />
            <div class="speech-bubble">
              <span class="speaker-tag">Award Presenter</span>
              <p>"All six honours officially earned. Zero objections permitted."</p>
            </div>
          </div>
          <div class="award-grid">
            ${AWARDS.map((a, i) => `
              <div class="award-cert">
                <div style="font-size:1.7rem;margin-bottom:4px;">${a.icon}</div>
                <div class="award-kicker">Official Award ${i + 1} of ${AWARDS.length}</div>
                <div class="award-name">${a.title}</div>
                <div class="award-recipient">Awarded to: Caw-Caw</div>
                <p class="award-note">${a.note}</p>
              </div>
            `).join("")}
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-secondary" id="btn-aw-one">View One by One</button>
          </div>
        `;
        document.getElementById("btn-aw-one").addEventListener("click", () => { showAll = false; draw(); });
        return;
      }

      const a = AWARDS[idx];
      modalBody.innerHTML = `
        <div class="mascot-row compact">
          <img src="${idx === AWARDS.length - 1 ? CROW.celebrate : CROW.excited}" alt="CAW-CAW presenter" class="crow-sm" />
          <div class="speech-bubble">
            <span class="speaker-tag">CAW-CAW</span>
            <p>"${a.crowComment}"</p>
          </div>
        </div>
        <div class="award-cert">
          <div style="font-size:2.3rem;margin-bottom:6px;">${a.icon}</div>
          <div class="award-kicker">Official Award ${idx + 1} of ${AWARDS.length}</div>
          <h4 class="award-name">${a.title}</h4>
          <div class="award-recipient">Awarded to: Caw-Caw</div>
          <p class="award-note">${a.note}</p>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-secondary" id="btn-aw-prev" ${idx === 0 ? "disabled" : ""}>Previous</button>
          <button type="button" class="btn btn-gold" id="btn-aw-next">${idx === AWARDS.length - 1 ? "See All 6 Awards" : "Next Award"}</button>
        </div>
      `;
      document.getElementById("btn-aw-prev").addEventListener("click", () => {
        if (idx > 0) { idx--; MusicEngine.sfx("click"); draw(); }
      });
      document.getElementById("btn-aw-next").addEventListener("click", () => {
        if (idx < AWARDS.length - 1) {
          idx++;
          if (idx === AWARDS.length - 1) { MusicEngine.sfx("celebrate"); Confetti.burst(55); }
          else MusicEngine.sfx("correct");
          draw();
        } else {
          showAll = true;
          draw();
        }
      });
    }
    draw();
  }

  /* -------------------------------------------------------------------
     GIFT 3: THE PERSONALITY QUIZ (Near the Window)
  ------------------------------------------------------------------- */
  function renderPersonalityQuizGift() {
    openPresentModal("Gift 3 · Near the Window", "The Caw-Caw Personality Quiz", "anim-quiz");
    let qIdx = 0;
    let score = 0;

    function draw() {
      if (qIdx >= PERSONALITY_QUIZ.length) {
        MusicEngine.sfx("celebrate");
        Confetti.burst(55);
        modalBody.innerHTML = `
          <div class="mascot-row compact">
            <img src="${CROW.celebrate}" alt="Celebrating CAW-CAW" class="crow-sm crow-hop" />
            <div class="speech-bubble">
              <span class="speaker-tag">CAW-CAW</span>
              <p>"The numbers are in! And surprisingly, my calculator refuses to show anything else."</p>
            </div>
          </div>
          <div class="award-cert">
            <div class="award-kicker">Quiz Points: ${score} / ${PERSONALITY_QUIZ.length}</div>
            <h4 class="award-name">Sister Compatibility: 100%</h4>
            <p class="award-note" style="font-size:1.02rem;color:var(--ink);font-weight:600;">
              Your sister compatibility score: 100%. Unfortunately, this also means you are stuck with each other.
            </p>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-secondary" id="btn-pq-retake">Retake Quiz</button>
          </div>
        `;
        document.getElementById("btn-pq-retake").addEventListener("click", () => {
          qIdx = 0;
          score = 0;
          draw();
        });
        return;
      }

      const item = PERSONALITY_QUIZ[qIdx];
      modalBody.innerHTML = `
        <div class="quiz-box">
          <div class="quiz-meta">
            <span>Question ${qIdx + 1} of ${PERSONALITY_QUIZ.length}</span>
            <span>Score: ${score}</span>
          </div>
          <h4 class="quiz-q">${item.q}</h4>
          <div class="options-list" id="pq-opts"></div>
          <div class="feedback-banner hidden" id="pq-fb"></div>
          <div class="card-actions hidden" id="pq-next-wrap">
            <button type="button" class="btn btn-primary" id="btn-pq-next">
              ${qIdx === PERSONALITY_QUIZ.length - 1 ? "See Compatibility Score" : "Next Question"}
            </button>
          </div>
        </div>
      `;

      const optsEl = document.getElementById("pq-opts");
      const fbEl = document.getElementById("pq-fb");
      const nextWrap = document.getElementById("pq-next-wrap");

      item.options.forEach((opt, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "opt-btn";
        b.innerHTML = `<span class="opt-key">${["A","B","C","D"][i]}</span><span></span>`;
        b.lastChild.textContent = opt;
        b.addEventListener("click", () => {
          Array.from(optsEl.children).forEach(el => (el.disabled = true));
          b.classList.add("selected");
          if (i === item.best) score++;
          fbEl.textContent = item.reply;
          fbEl.classList.remove("hidden");
          nextWrap.classList.remove("hidden");
          MusicEngine.sfx("correct");
        });
        optsEl.appendChild(b);
      });

      document.getElementById("btn-pq-next").addEventListener("click", () => {
        MusicEngine.sfx("click");
        qIdx++;
        draw();
      });
    }
    draw();
  }

  /* -------------------------------------------------------------------
     GIFT 4: OPEN WHEN ENVELOPES (Near the Fireplace)
  ------------------------------------------------------------------- */
  function renderOpenWhenGift() {
    openPresentModal("Gift 4 · Near the Fireplace", "Open When...", "anim-envelopes");
    modalBody.innerHTML = `
      <div class="mascot-row compact">
        <img src="${CROW.idle}" alt="CAW-CAW delivering envelopes" class="crow-xs" />
        <div class="speech-bubble">
          <span class="speaker-tag">CAW-CAW</span>
          <p>"Five sealed envelopes kept warm beside the fireplace. Tap any envelope to break the seal."</p>
        </div>
      </div>
      <div class="envelopes-grid" id="env-grid"></div>
      <div class="env-letter hidden" id="env-letter">
        <h4 id="env-letter-title"></h4>
        <p id="env-letter-text"></p>
      </div>
    `;

    const grid = document.getElementById("env-grid");
    OPEN_WHEN_ITEMS.forEach((env, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "envelope-btn" + (state.envelopesOpened[env.key] ? " opened" : "");
      btn.innerHTML = `
        <span class="env-seal">${idx + 1}</span>
        <span class="env-label">${env.title}</span>
        <span class="env-state">${state.envelopesOpened[env.key] ? "Opened" : "Tap to open"}</span>
      `;
      btn.addEventListener("click", () => {
        state.envelopesOpened[env.key] = true;
        saveState();
        btn.classList.add("opened");
        btn.querySelector(".env-state").textContent = "Opened";
        const box = document.getElementById("env-letter");
        document.getElementById("env-letter-title").textContent = env.title;
        document.getElementById("env-letter-text").textContent = env.message;
        box.classList.remove("hidden");
        MusicEngine.sfx("click");
      });
      grid.appendChild(btn);
    });
  }

  /* -------------------------------------------------------------------
     GIFT 5: SUSPENSE STORY -> UNLOCKS MOVIE NIGHT INVITATION
  ------------------------------------------------------------------- */
  function renderStoryAndMovieGift() {
    openPresentModal("Gift 5 · Mysterious Box", "THE CASE OF THE UNEXPECTED VISITOR", "anim-story");
    let step = state.storyCompleted ? -1 : 0; // -1 offers direct toggle if already completed
    let lastOutcome = "";

    function drawMovieTicket() {
      modalEyebrow.textContent = "Gift 5 · Bonus Unlocked";
      modalTitle.textContent = "OFFICIAL MOVIE NIGHT INVITATION 🎬";
      const status = state.movieStatus;
      let responseHTML = "";
      let crowPose = CROW.excited;
      let crowMsg = "\"Say yes! I am legally prohibited from touching the popcorn… mostly.\"";

      if (status === "accepted") {
        crowPose = CROW.celebrate;
        crowMsg = "\"CAWW CAWW! Best decision all week!\"";
        responseHTML = `
          <div class="ticket-response accepted">
            <strong style="display:block;font-size:1.05rem;margin-bottom:4px;">INVITATION ACCEPTED!</strong>
            Excellent! One movie night successfully scheduled. Now we just need to agree on the movie and snacks.
          </div>
        `;
      } else if (status === "later") {
        crowPose = CROW.idle;
        crowMsg = "\"No rush! My feather calendar stays open whenever you are ready.\"";
        responseHTML = `
          <div class="ticket-response pending">
            Fair enough. Even Christmas detectives need to check their calendars.
          </div>
        `;
      }

      modalBody.innerHTML = `
        <div class="movie-ticket">
          <div class="ticket-top">
            <span class="ticket-title">Admit Two · Home Theatre</span>
            <span class="eyebrow" style="margin:0;">No Expiry</span>
          </div>
          <p style="font-family:var(--font-serif);font-size:1.02rem;margin-bottom:8px;">Dear Caw-Caw,</p>
          <p style="margin-bottom:10px;">You are hereby invited to a movie night at home with your favourite annoying person.</p>
          <div class="ticket-details">
            <div><strong>Location:</strong> Home. Obviously.</div>
            <div><strong>Activity:</strong> Watching a movie together.</div>
            <div><strong>Snacks:</strong> To be negotiated.</div>
            <div><strong>Attendance:</strong> Highly recommended by your younger sister.</div>
            <div><strong>Movie selection:</strong> A joint decision, because I refuse to watch something boring. 😂</div>
          </div>
          <div class="mascot-row compact" style="margin-bottom:8px;">
            <img src="${crowPose}" alt="CAW-CAW movie night host" class="crow-xs" />
            <div class="speech-bubble">
              <span class="speaker-tag">CAW-CAW</span>
              <p>${crowMsg}</p>
            </div>
          </div>
          ${responseHTML}
          <div class="card-actions">
            <button type="button" class="btn btn-primary" id="btn-movie-accept">ACCEPT, CAWW CAWW!</button>
            ${status === "accepted" ? "" : `<button type="button" class="btn btn-secondary" id="btn-movie-later">I NEED TO CHECK MY SCHEDULE</button>`}
            <button type="button" class="btn btn-ghost" id="btn-back-to-story">Replay Story</button>
          </div>
        </div>
      `;

      document.getElementById("btn-movie-accept").addEventListener("click", () => {
        state.movieStatus = "accepted";
        saveState();
        MusicEngine.sfx("celebrate");
        Confetti.burst(55);
        CrowVoice.speak("Invitation accepted! One movie night successfully scheduled!");
        drawMovieTicket();
      });
      const laterBtn = document.getElementById("btn-movie-later");
      if (laterBtn) {
        laterBtn.addEventListener("click", () => {
          state.movieStatus = "later";
          saveState();
          MusicEngine.sfx("click");
          drawMovieTicket();
        });
      }
      document.getElementById("btn-back-to-story").addEventListener("click", () => {
        step = 0;
        lastOutcome = "";
        drawStory();
      });
    }

    function drawStory() {
      modalEyebrow.textContent = "Gift 5 · Mysterious Box";
      modalTitle.textContent = "THE CASE OF THE UNEXPECTED VISITOR";

      if (step === -1) {
        modalBody.innerHTML = `
          <div style="text-align:center;padding:12px;">
            <img src="${CROW.excited}" alt="CAW-CAW" class="crow-sm" style="margin:0 auto 12px;" />
            <p style="margin-bottom:16px;color:var(--ink-soft);">You have already solved the unexpected visitor mystery! Which part would you like to revisit?</p>
            <div class="card-actions">
              <button type="button" class="btn btn-secondary" id="btn-revisit-story-start">Replay Suspense Story</button>
              <button type="button" class="btn btn-gold" id="btn-open-movie-direct">Open Movie Night Ticket 🎬</button>
            </div>
          </div>
        `;
        document.getElementById("btn-revisit-story-start").addEventListener("click", () => { step = 0; drawStory(); });
        document.getElementById("btn-open-movie-direct").addEventListener("click", () => {
          MusicEngine.sfx("correct");
          drawMovieTicket();
        });
        return;
      }

      if (step >= STORY_STEPS.length) {
        state.storyCompleted = true;
        saveState();
        syncRoomUI();
        MusicEngine.sfx("celebrate");
        Confetti.burst(45);
        modalBody.innerHTML = `
          <div class="story-panel">
            <div class="mascot-row compact" style="margin-top:0;">
              <img src="${CROW.embarrassed}" alt="Embarrassed CAW-CAW" class="crow-sm" />
              <div class="speech-bubble dark-bubble">
                <span class="speaker-tag">CAW-CAW</span>
                <p>"In my defence… the reflection looked VERY convincing."</p>
              </div>
            </div>
            <p class="story-text">${lastOutcome}</p>
            <div class="feedback-banner" style="background:rgba(242,207,120,0.18);border-color:var(--gold-light);color:var(--cream);">
              <strong>Plot twist:</strong> The entire mystery was caused by a very confused crow. Case closed. Please do not hire this detective again.
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-gold" id="btn-unlock-movie">Unlock Movie Night Invitation 🎬</button>
              <button type="button" class="btn btn-secondary" id="btn-story-replay">Replay Story</button>
            </div>
          </div>
        `;
        document.getElementById("btn-unlock-movie").addEventListener("click", () => {
          MusicEngine.sfx("celebrate");
          Confetti.burst(50);
          drawMovieTicket();
        });
        document.getElementById("btn-story-replay").addEventListener("click", () => {
          step = 0;
          lastOutcome = "";
          drawStory();
        });
        return;
      }

      const cur = STORY_STEPS[step];
      modalBody.innerHTML = `
        <div class="story-panel">
          <div class="quiz-meta" style="color:var(--gold-light);">
            <span>Decision ${step + 1} of ${STORY_STEPS.length}</span>
            <span>Friendly Suspense</span>
          </div>
          ${lastOutcome ? `<p style="font-size:0.9rem;color:#dce4de;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,0.14);">${lastOutcome}</p>` : ""}
          <p class="story-text">${cur.prompt}</p>
          <div class="mascot-row compact">
            <img src="${CROW[cur.pose]}" alt="Detective CAW-CAW" class="crow-xs" />
            <div class="speech-bubble dark-bubble">
              <span class="speaker-tag">CAW-CAW</span>
              <p>"${cur.crowLine}"</p>
            </div>
          </div>
          <div class="options-list" id="story-opts"></div>
        </div>
      `;

      const optsEl = document.getElementById("story-opts");
      cur.choices.forEach(c => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "story-choice";
        b.textContent = c.label;
        b.addEventListener("click", () => {
          lastOutcome = c.outcome;
          step++;
          MusicEngine.sfx("click");
          drawStory();
        });
        optsEl.appendChild(b);
      });
    }

    drawStory();
  }

  /* -------------------------------------------------------------------
     FINAL LETTER & CLOSING SCENE
  ------------------------------------------------------------------- */
  document.getElementById("btn-to-closing").addEventListener("click", () => {
    MusicEngine.sfx("celebrate");
    Confetti.burst(75);
    goToScene("closing");
  });

  document.getElementById("btn-closing-tree").addEventListener("click", () => {
    MusicEngine.sfx("click");
    goToScene("tree");
  });

  document.getElementById("btn-closing-letter").addEventListener("click", () => {
    MusicEngine.sfx("click");
    goToScene("letter");
  });

  /* -------------------------------------------------------------------
     INITIALIZE
  ------------------------------------------------------------------- */
  MusicEngine.syncButton();
  CrowVoice.syncButton();
  syncSubscriptionUI();
  renderChallenge();
  renderDetective();
  syncRoomUI();

  if ((state.scene === "letter" || state.scene === "closing") && !allPresentsOpened()) {
    state.scene = state.detectiveDone ? "tree" : "budget";
  }
  goToScene(state.scene);
})();
